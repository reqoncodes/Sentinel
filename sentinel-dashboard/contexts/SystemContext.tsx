"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { ensureUniqueIds, newId } from "../lib/ids";

export interface Tenant {
  id: string;
  username: string;
  password: string;
  name: string;
  email: string;
  phoneNumber: string;
  university: string;
  program: string;
  power: number;
  voltage: number;
  current: number;
  frequency: number;
  kwh: number;
  bill: number;
  relay: boolean;
  status: "SAFE" | "OVERLOAD";
  alerts: Alert[];
  colorIndex?: number;
}

export interface Alert {
  id: string;
  tenantId: string;
  type: "Overcurrent" | "Overload";
  timestamp: Date;
  status: "Active" | "Resolved";
}

export interface SystemSettings {
  maxPowerThreshold: number;
  maxWattLimit: number;
  electricityRate: number;
  autoShutdown: boolean;
}

export interface UserProfile {
  userId: string;
  fullName: string;
  phoneNumber: string;
  university: string;
  program: string;
  email: string;
}

export interface ActivityLog {
  id: string;
  timestamp: Date;
  tenantId?: string;
  event: string;
  type: "relay" | "alert" | "settings" | "login" | "logout" | "overload";
  severity: "info" | "warning" | "critical";
}

interface SystemContextType {
  tenants: Tenant[];
  alerts: Alert[];
  settings: SystemSettings;
  activityLogs: ActivityLog[];
  userProfiles: UserProfile[];
  updateTenant: (id: string, updates: Partial<Tenant>) => void;
  addAlert: (alert: Omit<Alert, "id">) => void;
  acknowledgeAlert: (id: string) => void;
  updateSettings: (updates: Partial<SystemSettings>) => void;
  addActivityLog: (log: Omit<ActivityLog, "id">) => void;
  getTenantActivityLogs: (tenantId: string) => ActivityLog[];
  updateUserProfile: (profile: UserProfile) => void;
  getUserProfile: (userId: string) => UserProfile | null;
  createTenant: (tenant: Omit<Tenant, "id" | "alerts">, tenantId?: string) => Tenant;
  deleteTenant: (id: string) => boolean;
  getTenant: (id: string) => Tenant | null;
  persistData: () => void;
}

const SystemContext = createContext<SystemContextType | undefined>(undefined);

const initialTenants: Tenant[] = [
  { id: "1", username: "tenant1", password: "123", name: "Tenant A", email: "tenant1@sentinel.local", phoneNumber: "+63123456789", university: "Sample University", program: "Engineering", power: 45, voltage: 220, current: 0.20, frequency: 60, kwh: 75.2, bill: 827, status: "SAFE", relay: true, alerts: [], colorIndex: 0 },
  { id: "2", username: "tenant2", password: "123", name: "Tenant B", email: "tenant2@sentinel.local", phoneNumber: "+63123456790", university: "Sample University", program: "Engineering", power: 62, voltage: 220, current: 0.28, frequency: 60, kwh: 92.8, bill: 1021, status: "SAFE", relay: true, alerts: [], colorIndex: 1 },
  { id: "3", username: "tenant3", password: "123", name: "Tenant C", email: "tenant3@sentinel.local", phoneNumber: "+63123456791", university: "Sample University", program: "Engineering", power: 58, voltage: 220, current: 0.26, frequency: 60, kwh: 88.5, bill: 974, status: "SAFE", relay: true, alerts: [], colorIndex: 2 },
  { id: "4", username: "tenant4", password: "123", name: "Tenant D", email: "tenant4@sentinel.local", phoneNumber: "+63123456792", university: "Sample University", program: "Engineering", power: 51, voltage: 220, current: 0.23, frequency: 60, kwh: 79.3, bill: 872, status: "SAFE", relay: true, alerts: [], colorIndex: 3 },
];

const initialSettings: SystemSettings = {
  maxPowerThreshold: 800,
  maxWattLimit: 1000,
  electricityRate: 11,
  autoShutdown: true,
};

export function SystemProvider({ children }: { children: ReactNode }) {
  const [tenants, setTenants] = useState<Tenant[]>(initialTenants);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [settings, setSettings] = useState<SystemSettings>(initialSettings);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [userProfiles, setUserProfiles] = useState<UserProfile[]>([]);

  // Load all data from localStorage on mount
  useEffect(() => {
    const savedTenants = localStorage.getItem("sentinel-tenants");
    const savedSettings = localStorage.getItem("sentinel-settings");
    const savedProfiles = localStorage.getItem("sentinel-profiles");
    const savedLogs = localStorage.getItem("sentinel-logs");
    const savedAlerts = localStorage.getItem("sentinel-alerts");

    if (savedTenants) {
      try {
        const parsedTenants = JSON.parse(savedTenants);
        // Convert alert timestamps back to Date objects
        const tenantsWithDates = parsedTenants.map((tenant: any) => ({
          ...tenant,
          alerts:
            tenant.alerts?.map((alert: any) => ({
              ...alert,
              timestamp:
                typeof alert.timestamp === "string"
                  ? new Date(alert.timestamp)
                  : alert.timestamp,
            })) || [],
        }));

        const tenantsWithUniqueIds = ensureUniqueIds<Tenant>(
          tenantsWithDates as Tenant[],
          () => newId("tenant")
        );
        setTenants(tenantsWithUniqueIds);
      } catch (error) {
        console.error("Failed to load tenants", error);
      }
    }

    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
      } catch (error) {
        console.error("Failed to load settings", error);
      }
    }

    if (savedProfiles) {
      try {
        setUserProfiles(JSON.parse(savedProfiles));
      } catch (error) {
        console.error("Failed to load profiles", error);
      }
    }

    if (savedLogs) {
      try {
        const parsedLogs = JSON.parse(savedLogs);
        // Convert timestamp strings back to Date objects
        const logsWithDates = parsedLogs.map((log: any) => ({
          ...log,
          timestamp:
            typeof log.timestamp === "string" ? new Date(log.timestamp) : log.timestamp,
        }));
        const logsWithUniqueIds = ensureUniqueIds<ActivityLog>(
          logsWithDates as ActivityLog[],
          () => newId("log")
        );
        setActivityLogs(logsWithUniqueIds);
      } catch (error) {
        console.error("Failed to load activity logs", error);
      }
    }

    if (savedAlerts) {
      try {
        const parsedAlerts = JSON.parse(savedAlerts);
        const alertsWithDates = parsedAlerts.map((alert: any) => ({
          ...alert,
          timestamp:
            typeof alert.timestamp === "string"
              ? new Date(alert.timestamp)
              : alert.timestamp,
        }));
        const alertsWithUniqueIds = ensureUniqueIds<Alert>(
          alertsWithDates as Alert[],
          () => newId("alert")
        );
        setAlerts(alertsWithUniqueIds);
      } catch (error) {
        console.error("Failed to load alerts", error);
      }
    }
  }, []);

  const addActivityLog = (log: Omit<ActivityLog, "id">) => {
    const newLog: ActivityLog = {
      ...log,
      id: newId("log"),
    };
    setActivityLogs(prev => [newLog, ...prev].slice(0, 100)); // Keep last 100 logs
  };

  const getTenantActivityLogs = (tenantId: string) => {
    return activityLogs.filter(log => log.tenantId === tenantId);
  };

  const updateTenant = (id: string, updates: Partial<Tenant>) => {
    setTenants(prev => prev.map(tenant => {
      if (tenant.id === id) {
        // Log relay changes
        if (updates.relay !== undefined && updates.relay !== tenant.relay) {
          addActivityLog({
            timestamp: new Date(),
            tenantId: id,
            event: `Relay turned ${updates.relay ? "ON" : "OFF"}`,
            type: "relay",
            severity: "info",
          });
        }
        return { ...tenant, ...updates };
      }
      return tenant;
    }));
  };

  const addAlert = (alertData: Omit<Alert, "id">) => {
    const newAlert: Alert = {
      ...alertData,
      id: newId("alert"),
    };
    setAlerts(prev => [newAlert, ...prev]);
    
    // Log alert
    addActivityLog({
      timestamp: new Date(),
      tenantId: alertData.tenantId,
      event: `${alertData.type} detected`,
      type: "alert",
      severity: alertData.type === "Overload" ? "critical" : "warning",
    });
  };

  const acknowledgeAlert = (id: string) => {
    setAlerts(prev => prev.map(alert =>
      alert.id === id ? { ...alert, status: "Resolved" } : alert
    ));
  };

  const updateSettings = (updates: Partial<SystemSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
    addActivityLog({
      timestamp: new Date(),
      event: `Settings updated: ${Object.keys(updates).join(", ")}`,
      type: "settings",
      severity: "info",
    });
  };

  const updateUserProfile = (profile: UserProfile) => {
    setUserProfiles(prev => {
      const existing = prev.findIndex(p => p.userId === profile.userId);
      let updated;
      if (existing !== -1) {
        updated = [...prev];
        updated[existing] = profile;
      } else {
        updated = [...prev, profile];
      }
      localStorage.setItem("sentinel-profiles", JSON.stringify(updated));
      return updated;
    });
  };

  const getUserProfile = (userId: string): UserProfile | null => {
    return userProfiles.find(p => p.userId === userId) || null;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTenants(prevTenants => {
        const updatedTenants = prevTenants.map(tenant => {
          let newPower = 0;
          let newVoltage = 220 + (Math.random() - 0.5) * 10; // 215-225V variation
          let newFrequency = 50 + (Math.random() - 0.5) * 0.5; // 49.75-50.25 Hz variation

          if (tenant.relay) {
            // Generate realistic power based on load type
            const rand = Math.random();
            
            if (rand < 0.7) {
              // Base load: 20W–80W (70% of the time)
              newPower = 20 + Math.random() * 60;
            } else if (rand < 0.95) {
              // Medium load: 80W–300W (25% of the time)
              newPower = 80 + Math.random() * 220;
            } else {
              // Occasional spikes: 300W–800W (5% of the time)
              newPower = 300 + Math.random() * 500;
            }

            // Add small random fluctuations ±10%
            newPower = newPower * (0.9 + Math.random() * 0.2);
          } else {
            newPower = 0;
          }

          // Calculate current from power and voltage: I = P/V
          const newCurrent = newPower > 0 ? newPower / newVoltage : 0;

          // Calculate kWh accumulation: (power in W / 1000) * time in hours
          // 2.5 second interval = 2.5 / 3600 hours = 0.000694 hours
          const timeHours = 2.5 / 3600;
          const newKwh = tenant.kwh + (newPower / 1000) * timeHours;

          // Calculate bill based on current electricityRate
          const newBill = Math.round(newKwh * settings.electricityRate);

          // Check for overload
          const overload = tenant.relay && newPower > settings.maxPowerThreshold;
          const newRelay = overload && settings.autoShutdown ? false : tenant.relay;
          const newStatus: Tenant["status"] = overload ? "OVERLOAD" : "SAFE";

          // Add alert to tenant if overload and no active alert
          let newAlerts = [...tenant.alerts];
          if (overload && !tenant.alerts.some(a => a.status === "Active")) {
            newAlerts.push({
              id: newId("alert"),
              tenantId: tenant.id,
              type: "Overload",
              timestamp: new Date(),
              status: "Active",
            });
          }

          // Log auto-shutdown if triggered
          if (overload && newRelay === false && tenant.relay === true) {
            addActivityLog({
              timestamp: new Date(),
              tenantId: tenant.id,
              event: "Auto-shutdown triggered (overload)",
              type: "overload",
              severity: "critical",
            });
          }

          return {
            ...tenant,
            power: Math.round(newPower * 10) / 10, // Round to 1 decimal
            voltage: Math.round(newVoltage * 10) / 10, // Round to 1 decimal
            current: Math.round(newCurrent * 1000) / 1000, // Round to 3 decimal places (A)
            frequency: Math.round(newFrequency * 100) / 100, // Round to 2 decimal places
            kwh: Math.round(newKwh * 10) / 10, // Round to 1 decimal
            bill: newBill,
            relay: newRelay,
            status: newStatus,
            alerts: newAlerts,
          };
        });

        return updatedTenants;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [settings]);

  useEffect(() => {
    const checkAlerts = () => {
      setAlerts(prevAlerts => {
        const newAlerts: Alert[] = [];

        tenants.forEach(tenant => {
          const isOverload = tenant.status === "OVERLOAD";
          const hasActive = prevAlerts.some(
            alert => alert.tenantId === tenant.id && alert.status === "Active"
          );

          if (isOverload && !hasActive) {
            newAlerts.push({
              id: newId("alert"),
              tenantId: tenant.id,
              type: "Overload",
              timestamp: new Date(),
              status: "Active",
            });
          }
        });

        return newAlerts.length > 0 ? [...newAlerts, ...prevAlerts] : prevAlerts;
      });
    };

    const alertTimer = setTimeout(checkAlerts, 100);
    return () => clearTimeout(alertTimer);
  }, [tenants]);

  const createTenant = (tenantData: Omit<Tenant, "id" | "alerts">, tenantId?: string): Tenant => {
    const createdId = tenantId || newId("tenant");
    const colorIndex = tenants.length % 8;
    const newTenant: Tenant = {
      ...tenantData,
      id: createdId,
      alerts: [],
      colorIndex,
    };
    
    setTenants(prev => [...prev, newTenant]);
    
    addActivityLog({
      timestamp: new Date(),
      event: `New tenant account created: ${tenantData.name}`,
      type: "login",
      severity: "info",
    });
    
    return newTenant;
  };

  const deleteTenant = (id: string): boolean => {
    const tenant = tenants.find(t => t.id === id);
    if (!tenant) return false;
    
    setTenants(prev => prev.filter(t => t.id !== id));
    setAlerts(prev => prev.filter(a => a.tenantId !== id));
    
    addActivityLog({
      timestamp: new Date(),
      event: `Tenant account deleted: ${tenant.name}`,
      type: "login",
      severity: "info",
    });
    
    return true;
  };

  const getTenant = (id: string): Tenant | null => {
    return tenants.find(t => t.id === id) || null;
  };

  const persistData = () => {
    try {
      localStorage.setItem("sentinel-tenants", JSON.stringify(tenants));
      localStorage.setItem("sentinel-settings", JSON.stringify(settings));
      localStorage.setItem("sentinel-profiles", JSON.stringify(userProfiles));
      localStorage.setItem("sentinel-logs", JSON.stringify(activityLogs));
      localStorage.setItem("sentinel-alerts", JSON.stringify(alerts));
    } catch (error) {
      console.error("Failed to persist data:", error);
    }
  };

  // Persist data whenever it changes
  useEffect(() => {
    persistData();
  }, [tenants, settings, userProfiles, activityLogs]);

  return (
    <SystemContext.Provider value={{
      tenants,
      alerts,
      settings,
      activityLogs,
      userProfiles,
      updateTenant,
      addAlert,
      acknowledgeAlert,
      updateSettings,
      addActivityLog,
      getTenantActivityLogs,
      updateUserProfile,
      getUserProfile,
      createTenant,
      deleteTenant,
      getTenant,
      persistData,
    }}>
      {children}
    </SystemContext.Provider>
  );
}

export function useSystem() {
  const context = useContext(SystemContext);
  if (!context) {
    throw new Error("useSystem must be used within a SystemProvider");
  }
  return context;
}