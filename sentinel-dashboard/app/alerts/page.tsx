"use client";

import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import { motion } from "framer-motion";
import { useSystem } from "../../contexts/SystemContext";
import { AlertTriangle, CheckCircle, Clock } from "lucide-react";
import DashboardLayout from "../../components/DashboardLayout";

export default function AlertsPage() {
  const { alerts, acknowledgeAlert, tenants } = useSystem();

  const getTenantName = (tenantId: string) => {
    return tenants.find(t => t.id === tenantId)?.name || `Tenant ${tenantId}`;
  };

  const activeAlerts = alerts.filter(alert => alert.status === "Active");
  const resolvedAlerts = alerts.filter(alert => alert.status === "Resolved");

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
            className="text-3xl font-bold text-white mb-8 bg-gradient-to-r from-red-400 to-pink-500 bg-clip-text text-transparent"
          >
            System Alerts
          </motion.h1>

          <div className="space-y-8">
            {activeAlerts.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse" />
                  Active Alerts ({activeAlerts.length})
                </h2>
                <div className="space-y-4">
                  {activeAlerts.map((alert) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-red-500/10 backdrop-blur-xl p-6 rounded-2xl border border-red-400/20 shadow-2xl"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <AlertTriangle className="text-red-400" size={24} />
                          <div>
                            <h3 className="text-red-400 font-bold text-lg">{alert.type} Alert</h3>
                            <p className="text-white/80">{getTenantName(alert.tenantId)}</p>
                            <p className="text-white/60 text-sm flex items-center gap-1 mt-1">
                              <Clock size={14} />
                              {alert.timestamp.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => acknowledgeAlert(alert.id)}
                          className="flex items-center gap-2 px-4 py-2 bg-green-500/20 hover:bg-green-500/30 border border-green-400/50 rounded-xl text-green-400 transition-all duration-300"
                        >
                          <CheckCircle size={16} />
                          Acknowledge
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {resolvedAlerts.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <CheckCircle className="text-green-400" size={20} />
                  Resolved Alerts ({resolvedAlerts.length})
                </h2>
                <div className="space-y-4">
                  {resolvedAlerts.map((alert) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-green-500/10 backdrop-blur-xl p-6 rounded-2xl border border-green-400/20"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <CheckCircle className="text-green-400" size={24} />
                          <div>
                            <h3 className="text-green-400 font-bold text-lg">{alert.type} Alert</h3>
                            <p className="text-white/80">{getTenantName(alert.tenantId)}</p>
                            <p className="text-white/60 text-sm flex items-center gap-1 mt-1">
                              <Clock size={14} />
                              {alert.timestamp.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-green-400 font-medium">Resolved</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {alerts.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <CheckCircle className="text-green-400 mx-auto mb-4" size={48} />
                <h3 className="text-white text-xl font-bold mb-2">All Clear</h3>
                <p className="text-white/60">No alerts at this time</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}