"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type UserRole = "admin" | "tenant";

export interface User {
  id: string;
  username: string;
  role: UserRole;
  tenantId?: string; // Only for tenant users
}

export interface TenantAccount {
  id: string;
  username: string;
  password: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  university: string;
  program: string;
  status: "Active" | "Inactive";
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
  createTenantAccount: (account: Omit<TenantAccount, "id">) => TenantAccount | null;
  updateTenantAccount: (id: string, updates: Partial<TenantAccount>) => boolean;
  deleteTenantAccount: (id: string) => boolean;
  getTenantAccounts: () => TenantAccount[];
  getTenantAccount: (id: string) => TenantAccount | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Default admin user
const defaultUsers: User[] = [
  { id: "admin", username: "admin", role: "admin" },
];

const defaultPasswords: Record<string, string> = {
  admin: "123",
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [users, setUsers] = useState<User[]>(defaultUsers);
  const [passwords, setPasswords] = useState<Record<string, string>>(defaultPasswords);
  const [tenantAccounts, setTenantAccounts] = useState<TenantAccount[]>([]);

  // Load user sessions and accounts from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("sentinel-user");
    const savedAccounts = localStorage.getItem("sentinel-accounts");
    const savedUsers = localStorage.getItem("sentinel-users");
    const savedPasswords = localStorage.getItem("sentinel-passwords");

    if (savedAccounts) {
      try {
        setTenantAccounts(JSON.parse(savedAccounts));
      } catch (error) {
        console.error("Failed to load accounts", error);
      }
    } else {
      // Initialize with demo accounts
      const demoAccounts: TenantAccount[] = [
        {
          id: "1",
          username: "tenant1",
          password: "123",
          fullName: "Tenant A",
          email: "tenant1@sentinel.local",
          phoneNumber: "+63123456789",
          university: "Sample University",
          program: "Engineering",
          status: "Active",
        },
        {
          id: "2",
          username: "tenant2",
          password: "123",
          fullName: "Tenant B",
          email: "tenant2@sentinel.local",
          phoneNumber: "+63123456790",
          university: "Sample University",
          program: "Engineering",
          status: "Active",
        },
        {
          id: "3",
          username: "tenant3",
          password: "123",
          fullName: "Tenant C",
          email: "tenant3@sentinel.local",
          phoneNumber: "+63123456791",
          university: "Sample University",
          program: "Engineering",
          status: "Active",
        },
        {
          id: "4",
          username: "tenant4",
          password: "123",
          fullName: "Tenant D",
          email: "tenant4@sentinel.local",
          phoneNumber: "+63123456792",
          university: "Sample University",
          program: "Engineering",
          status: "Active",
        },
      ];
      setTenantAccounts(demoAccounts);
      localStorage.setItem("sentinel-accounts", JSON.stringify(demoAccounts));
    }

    if (savedUsers) {
      try {
        setUsers(JSON.parse(savedUsers));
      } catch (error) {
        console.error("Failed to load users", error);
      }
    } else {
      // Initialize with demo tenant users
      const demoUsers: User[] = [
        ...defaultUsers,
        { id: "1", username: "tenant1", role: "tenant", tenantId: "1" },
        { id: "2", username: "tenant2", role: "tenant", tenantId: "2" },
        { id: "3", username: "tenant3", role: "tenant", tenantId: "3" },
        { id: "4", username: "tenant4", role: "tenant", tenantId: "4" },
      ];
      setUsers(demoUsers);
      localStorage.setItem("sentinel-users", JSON.stringify(demoUsers));
    }

    if (savedPasswords) {
      try {
        setPasswords(JSON.parse(savedPasswords));
      } catch (error) {
        console.error("Failed to load passwords", error);
      }
    } else {
      // Initialize with demo passwords
      const demoPasswords = {
        ...defaultPasswords,
        tenant1: "123",
        tenant2: "123",
        tenant3: "123",
        tenant4: "123",
      };
      setPasswords(demoPasswords);
      localStorage.setItem("sentinel-passwords", JSON.stringify(demoPasswords));
    }

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        localStorage.removeItem("sentinel-user");
      }
    }

    // Mark loading as complete
    setIsLoading(false);
  }, []);

  const login = (username: string, password: string): boolean => {
    const foundUser = users.find(u => u.username === username);
    if (foundUser && passwords[username] === password) {
      setUser(foundUser);
      localStorage.setItem("sentinel-user", JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("sentinel-user");
  };

  const createTenantAccount = (account: Omit<TenantAccount, "id">): TenantAccount | null => {
    // Check if username already exists
    if (users.some(u => u.username === account.username)) {
      return null;
    }

    const newId = Date.now().toString();
    const newAccount: TenantAccount = {
      ...account,
      id: newId,
    };

    // Add new user
    const newUser: User = {
      id: newId,
      username: account.username,
      role: "tenant",
      tenantId: newId,
    };

    const updatedUsers = [...users, newUser];
    const updatedPasswords = { ...passwords, [account.username]: account.password };
    const updatedAccounts = [...tenantAccounts, newAccount];

    setUsers(updatedUsers);
    setPasswords(updatedPasswords);
    setTenantAccounts(updatedAccounts);

    // Persist to localStorage
    localStorage.setItem("sentinel-users", JSON.stringify(updatedUsers));
    localStorage.setItem("sentinel-passwords", JSON.stringify(updatedPasswords));
    localStorage.setItem("sentinel-accounts", JSON.stringify(updatedAccounts));

    return newAccount;
  };

  const updateTenantAccount = (id: string, updates: Partial<TenantAccount>): boolean => {
    const accountIndex = tenantAccounts.findIndex(acc => acc.id === id);
    if (accountIndex === -1) return false;

    const updatedAccount = { ...tenantAccounts[accountIndex], ...updates };
    const updatedAccounts = [...tenantAccounts];
    updatedAccounts[accountIndex] = updatedAccount;

    // If username changed, update users and passwords
    if (updates.username && updates.username !== tenantAccounts[accountIndex].username) {
      const oldUsername = tenantAccounts[accountIndex].username;
      const newUsername = updates.username;
      
      const updatedUsers = users.map(u =>
        u.id === id ? { ...u, username: newUsername } : u
      );
      
      const updatedPasswords = { ...passwords };
      delete updatedPasswords[oldUsername];
      if (updates.password) {
        updatedPasswords[newUsername] = updates.password;
      } else {
        updatedPasswords[newUsername] = passwords[oldUsername];
      }

      setUsers(updatedUsers);
      setPasswords(updatedPasswords);
      localStorage.setItem("sentinel-users", JSON.stringify(updatedUsers));
      localStorage.setItem("sentinel-passwords", JSON.stringify(updatedPasswords));
    } else if (updates.password) {
      const username = tenantAccounts[accountIndex].username;
      const updatedPasswords = { ...passwords, [username]: updates.password };
      setPasswords(updatedPasswords);
      localStorage.setItem("sentinel-passwords", JSON.stringify(updatedPasswords));
    }

    setTenantAccounts(updatedAccounts);
    localStorage.setItem("sentinel-accounts", JSON.stringify(updatedAccounts));
    return true;
  };

  const deleteTenantAccount = (id: string): boolean => {
    const account = tenantAccounts.find(acc => acc.id === id);
    if (!account) return false;

    const updatedAccounts = tenantAccounts.filter(acc => acc.id !== id);
    const updatedUsers = users.filter(u => u.id !== id);
    
    const updatedPasswords = { ...passwords };
    delete updatedPasswords[account.username];

    setTenantAccounts(updatedAccounts);
    setUsers(updatedUsers);
    setPasswords(updatedPasswords);

    localStorage.setItem("sentinel-accounts", JSON.stringify(updatedAccounts));
    localStorage.setItem("sentinel-users", JSON.stringify(updatedUsers));
    localStorage.setItem("sentinel-passwords", JSON.stringify(updatedPasswords));

    // If the deleted account was logged in, logout
    if (user?.id === id) {
      setUser(null);
      localStorage.removeItem("sentinel-user");
    }

    return true;
  };

  const getTenantAccounts = (): TenantAccount[] => {
    return tenantAccounts;
  };

  const getTenantAccount = (id: string): TenantAccount | null => {
    return tenantAccounts.find(acc => acc.id === id) || null;
  };

  const isAuthenticated = user !== null;

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      login,
      logout,
      isAuthenticated,
      createTenantAccount,
      updateTenantAccount,
      deleteTenantAccount,
      getTenantAccounts,
      getTenantAccount,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}