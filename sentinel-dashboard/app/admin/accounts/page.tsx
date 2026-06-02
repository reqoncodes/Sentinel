"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../../../components/Sidebar";
import Topbar from "../../../components/Topbar";
import { motion } from "framer-motion";
import { useAuth, TenantAccount } from "../../../contexts/AuthContext";
import { useSystem } from "../../../contexts/SystemContext";
import { Trash2, Edit2, Plus, Search, Power } from "lucide-react";
import DashboardLayout from "../../../components/DashboardLayout";

export default function AccountsPage() {
  const { user, isLoading, getTenantAccounts, createTenantAccount, updateTenantAccount, deleteTenantAccount } = useAuth();
  const { createTenant, deleteTenant, tenants } = useSystem();
  const router = useRouter();
  const [accounts, setAccounts] = useState<TenantAccount[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<TenantAccount, "id">>({
    username: "",
    password: "",
    fullName: "",
    email: "",
    phoneNumber: "",
    university: "",
    program: "",
    status: "Active",
  });

  useEffect(() => {
    // Wait for auth context to finish loading
    if (isLoading) return;
    
    if (!user || user.role !== "admin") {
      router.push("/");
      return;
    }
    loadAccounts();
  }, [user, isLoading, router]);

  const loadAccounts = () => {
    const allAccounts = getTenantAccounts();
    setAccounts(allAccounts);
  };

  const handleCreateOrUpdate = () => {
    if (!formData.username || !formData.password || !formData.fullName || !formData.email) {
      alert("Please fill in all required fields");
      return;
    }

    if (editingId) {
      const success = updateTenantAccount(editingId, formData);
      if (success) {
        // Update corresponding tenant in SystemContext
        const tenant = tenants.find(t => t.username === formData.username);
        if (tenant) {
          // Tenant data could be synced here if needed
        }
        loadAccounts();
        resetForm();
      }
    } else {
      // Create account in AuthContext first
      const newAccount = createTenantAccount(formData);
      if (newAccount) {
        // Then create corresponding tenant in SystemContext with matching ID
        createTenant({
          username: formData.username,
          password: formData.password,
          name: formData.fullName,
          email: formData.email,
          phoneNumber: formData.phoneNumber,
          university: formData.university,
          program: formData.program,
          power: 30 + Math.random() * 70,
          voltage: 220,
          current: 0.15 + Math.random() * 0.15,
          frequency: 60,
          kwh: 50 + Math.random() * 100,
          bill: Math.round((50 + Math.random() * 100) * 11),
          relay: true,
          status: "SAFE",
        }, newAccount.id); // Pass the account ID so tenant has matching ID
        loadAccounts();
        resetForm();
      } else {
        alert("Username already exists");
      }
    }
  };

  const handleEdit = (account: TenantAccount) => {
    setFormData({
      username: account.username,
      password: account.password,
      fullName: account.fullName,
      email: account.email,
      phoneNumber: account.phoneNumber,
      university: account.university,
      program: account.program,
      status: account.status,
    });
    setEditingId(account.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this account?")) {
      const account = accounts.find(a => a.id === id);
      if (account) {
        // Delete from AuthContext
        const success = deleteTenantAccount(id);
        if (success) {
          // Delete corresponding tenant from SystemContext
          const tenant = tenants.find(t => t.username === account.username);
          if (tenant) {
            deleteTenant(tenant.id);
          }
          loadAccounts();
        }
      }
    }
  };

  const handleStatusToggle = (account: TenantAccount) => {
    const newStatus = account.status === "Active" ? "Inactive" : "Active";
    updateTenantAccount(account.id, { status: newStatus });
    loadAccounts();
  };

  const resetForm = () => {
    setFormData({
      username: "",
      password: "",
      fullName: "",
      email: "",
      phoneNumber: "",
      university: "",
      program: "",
      status: "Active",
    });
    setEditingId(null);
    setShowForm(false);
  };

  const filteredAccounts = accounts.filter(account =>
    account.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-[#0f172a] to-[#020617] min-h-screen flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="bg-gradient-to-br from-[#0f172a] to-[#020617] min-h-screen flex items-center justify-center">
        <div className="text-white">Access Denied</div>
      </div>
    );
  }

  return (
    <DashboardLayout
      variant="admin"
      renderSidebar={({ collapsed, mobileOpen, closeMobile }) => (
        <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} closeMobile={closeMobile} />
      )}
      renderTopbar={({ onMenuClick }) => <Topbar onMenuClick={onMenuClick} />}
    >
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-8 space-y-8">
            {/* Page Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between"
            >
              <div>
                <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Account Management
                </h1>
                <p className="text-white/60">Create, edit, and manage tenant accounts</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowForm(!showForm)}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/50"
              >
                <Plus size={20} />
                New Account
              </motion.button>
            </motion.div>

            {/* Create/Edit Form */}
            {showForm && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-2xl"
              >
                <h2 className="text-2xl font-bold text-white mb-6">
                  {editingId ? "Edit Account" : "Create New Account"}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-2 bg-black/30 border border-white/20 rounded-lg text-white focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2 bg-black/30 border border-white/20 rounded-lg text-white focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">Username *</label>
                    <input
                      type="text"
                      value={formData.username}
                      onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                      disabled={!!editingId}
                      className="w-full px-4 py-2 bg-black/30 border border-white/20 rounded-lg text-white focus:border-cyan-400 focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">Password *</label>
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full px-4 py-2 bg-black/30 border border-white/20 rounded-lg text-white focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      className="w-full px-4 py-2 bg-black/30 border border-white/20 rounded-lg text-white focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">University</label>
                    <input
                      type="text"
                      value={formData.university}
                      onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                      className="w-full px-4 py-2 bg-black/30 border border-white/20 rounded-lg text-white focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">Program/Course</label>
                    <input
                      type="text"
                      value={formData.program}
                      onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                      className="w-full px-4 py-2 bg-black/30 border border-white/20 rounded-lg text-white focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as "Active" | "Inactive" })}
                      className="w-full px-4 py-2 bg-black/30 border border-white/20 rounded-lg text-white focus:border-cyan-400 focus:outline-none transition-colors"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCreateOrUpdate}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-lg transition-all duration-300"
                  >
                    {editingId ? "Update Account" : "Create Account"}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={resetForm}
                    className="flex-1 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-lg transition-all duration-300"
                  >
                    Cancel
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="relative"
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
              <input
                type="text"
                placeholder="Search by name, email, or username..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-cyan-400/50 focus:outline-none transition-all"
              />
            </motion.div>

            {/* Accounts Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5">
                      <th className="px-6 py-4 text-left text-white/80 font-semibold text-sm">Name</th>
                      <th className="px-6 py-4 text-left text-white/80 font-semibold text-sm">Email</th>
                      <th className="px-6 py-4 text-left text-white/80 font-semibold text-sm">Username</th>
                      <th className="px-6 py-4 text-left text-white/80 font-semibold text-sm">University</th>
                      <th className="px-6 py-4 text-left text-white/80 font-semibold text-sm">Status</th>
                      <th className="px-6 py-4 text-center text-white/80 font-semibold text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAccounts.map((account, index) => (
                      <motion.tr
                        key={account.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                      >
                        <td className="px-6 py-4 text-white">{account.fullName}</td>
                        <td className="px-6 py-4 text-white/70 text-sm">{account.email}</td>
                        <td className="px-6 py-4 text-white/70 text-sm font-mono">{account.username}</td>
                        <td className="px-6 py-4 text-white/70 text-sm">{account.university || "-"}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                              account.status === "Active"
                                ? "bg-green-500/20 text-green-400 border border-green-400/30"
                                : "bg-red-500/20 text-red-400 border border-red-400/30"
                            }`}
                            onClick={() => handleStatusToggle(account)}
                          >
                            <Power size={12} />
                            {account.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-3">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleEdit(account)}
                              className="p-2 text-cyan-400 hover:bg-cyan-400/20 rounded-lg transition-all"
                              title="Edit"
                            >
                              <Edit2 size={18} />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleDelete(account.id)}
                              className="p-2 text-red-400 hover:bg-red-400/20 rounded-lg transition-all"
                              title="Delete"
                            >
                              <Trash2 size={18} />
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredAccounts.length === 0 && (
                <div className="p-8 text-center text-white/60">
                  {accounts.length === 0 ? "No accounts yet. Create one to get started!" : "No accounts match your search."}
                </div>
              )}
            </motion.div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/10 border border-cyan-400/30 rounded-xl p-6">
                <p className="text-white/60 text-sm mb-2">Total Accounts</p>
                <p className="text-3xl font-bold text-cyan-400">{accounts.length}</p>
              </div>
              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/10 border border-green-400/30 rounded-xl p-6">
                <p className="text-white/60 text-sm mb-2">Active Accounts</p>
                <p className="text-3xl font-bold text-green-400">{accounts.filter(a => a.status === "Active").length}</p>
              </div>
              <div className="bg-gradient-to-br from-red-500/20 to-orange-500/10 border border-red-400/30 rounded-xl p-6">
                <p className="text-white/60 text-sm mb-2">Inactive Accounts</p>
                <p className="text-3xl font-bold text-red-400">{accounts.filter(a => a.status === "Inactive").length}</p>
              </div>
            </motion.div>
          </div>
        </div>
    </DashboardLayout>
  );
}
