"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import { motion } from "framer-motion";
import { useSystem } from "../../contexts/SystemContext";
import { Power, PowerOff, ArrowLeft, Zap, DollarSign } from "lucide-react";
import { formatPeso } from "../../lib/formatters";
import DashboardLayout from "../../components/DashboardLayout";

export default function TenantsPage() {
  const { tenants, updateTenant } = useSystem();
  const [selectedTenant, setSelectedTenant] = useState<string | null>(null);

  const handlePowerToggle = (tenantId: string, on: boolean) => {
    updateTenant(tenantId, { relay: on });
  };

  const selectedTenantData = tenants.find((t) => t.id === selectedTenant);

  if (selectedTenant && selectedTenantData) {
    return (
      <DashboardLayout
        variant="admin"
        renderSidebar={({ collapsed, mobileOpen, closeMobile }) => (
          <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} closeMobile={closeMobile} />
        )}
        renderTopbar={({ onMenuClick }) => <Topbar onMenuClick={onMenuClick} />}
      >
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="max-w-4xl mx-auto"
              >
                <button
                  onClick={() => setSelectedTenant(null)}
                  className="flex items-center gap-2 mb-8 px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 rounded-xl text-cyan-400 transition-all duration-300"
                >
                  <ArrowLeft size={16} />
                  Back to Tenants
                </button>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-2xl"
                >
                  <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold text-white">{selectedTenantData.name}</h1>
                    <div
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        selectedTenantData.status === "SAFE"
                          ? "bg-green-500/20 text-green-400"
                          : selectedTenantData.status === "OVERLOAD"
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {selectedTenantData.status}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white/5 p-4 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap size={16} className="text-cyan-400" />
                        <span className="text-white/80 text-sm">Current Power</span>
                      </div>
                      <p className="text-2xl font-bold text-white">{selectedTenantData.power} W</p>
                    </div>

                    <div className="bg-white/5 p-4 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap size={16} className="text-blue-400" />
                        <span className="text-white/80 text-sm">Total kWh</span>
                      </div>
                      <p className="text-2xl font-bold text-white">{selectedTenantData.kwh.toFixed(1)}</p>
                    </div>

                    <div className="bg-white/5 p-4 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign size={16} className="text-green-400" />
                        <span className="text-white/80 text-sm">Estimated Bill</span>
                      </div>
                      <p className="text-2xl font-bold text-white">{formatPeso(selectedTenantData.bill)}</p>
                    </div>

                    <div className="bg-white/5 p-4 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Power size={16} className={selectedTenantData.relay ? "text-green-400" : "text-red-400"} />
                        <span className="text-white/80 text-sm">Relay Status</span>
                      </div>
                      <p className={`text-lg font-bold ${selectedTenantData.relay ? "text-green-400" : "text-red-400"}`}>
                        {selectedTenantData.relay ? "ON" : "OFF"}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handlePowerToggle(selectedTenantData.id, true)}
                      disabled={selectedTenantData.relay}
                      className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                        selectedTenantData.relay
                          ? "bg-gray-500/20 text-gray-400 cursor-not-allowed"
                          : "bg-green-500/20 hover:bg-green-500/30 border border-green-400/50 text-green-400"
                      }`}
                    >
                      <Power size={16} />
                      Power ON
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handlePowerToggle(selectedTenantData.id, false)}
                      disabled={!selectedTenantData.relay}
                      className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                        !selectedTenantData.relay
                          ? "bg-gray-500/20 text-gray-400 cursor-not-allowed"
                          : "bg-red-500/20 hover:bg-red-500/30 border border-red-400/50 text-red-400"
                      }`}
                    >
                      <PowerOff size={16} />
                      Power OFF
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
      </DashboardLayout>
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
        <div className="p-4 sm:p-8">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold text-white mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
            >
              Tenant Management
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {tenants.map((tenant, index) => (
                <motion.div
                  key={tenant.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  onClick={() => setSelectedTenant(tenant.id)}
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl cursor-pointer overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-white">{tenant.name}</h3>
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className={`w-3 h-3 rounded-full ${
                          tenant.status === "SAFE" ? "bg-green-400 shadow-green-400/50" :
                          tenant.status === "OVERLOAD" ? "bg-yellow-400 shadow-yellow-400/50" :
                          "bg-red-400 shadow-red-400/50 animate-pulse"
                        } shadow-lg`}
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-white/80 text-sm">Power</span>
                        <span className="text-white font-medium">{tenant.power} W</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-white/80 text-sm">Total kWh</span>
                        <span className="text-white font-medium">{tenant.kwh.toFixed(1)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-white/80 text-sm">Bill</span>
                        <span className="text-white font-medium">₱{tenant.bill}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-white/80 text-sm">Status</span>
                        <span className={`text-sm font-medium ${
                          tenant.status === "SAFE" ? "text-green-400" :
                          tenant.status === "OVERLOAD" ? "text-yellow-400" :
                          "text-red-400"
                        }`}>
                          {tenant.status}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/10">
                      <div className="flex items-center justify-between">
                        <span className="text-white/80 text-sm">Relay</span>
                        <div className={`px-2 py-1 rounded text-xs font-medium ${
                          tenant.relay ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                        }`}>
                          {tenant.relay ? "ON" : "OFF"}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
    </DashboardLayout>
  );
}
