"use client";

import { AlertTriangle, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSystem } from "../contexts/SystemContext";

interface TenantAlertsProps {
  tenantId: string;
}

export default function TenantAlerts({ tenantId }: TenantAlertsProps) {
  const { tenants } = useSystem();
  const tenant = tenants.find(t => t.id === tenantId);

  if (!tenant) {
    return null;
  }

  const activeAlerts = tenant.alerts.filter(alert => alert.status === "Active");
  const resolvedAlerts = tenant.alerts.filter(alert => alert.status === "Resolved");

  const getSeverityColor = (type: string) => {
    switch (type) {
      case "Overload":
        return "from-red-400 to-orange-500";
      case "Overcurrent":
        return "from-yellow-400 to-orange-500";
      default:
        return "from-cyan-400 to-blue-500";
    }
  };

  const getSeverityBg = (type: string) => {
    switch (type) {
      case "Overload":
        return "bg-red-500/20 border-red-400/50";
      case "Overcurrent":
        return "bg-yellow-500/20 border-yellow-400/50";
      default:
        return "bg-cyan-500/20 border-cyan-400/50";
    }
  };

  const getSeverityText = (type: string) => {
    switch (type) {
      case "Overload":
        return "text-red-400";
      case "Overcurrent":
        return "text-yellow-400";
      default:
        return "text-cyan-400";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-xl font-bold">System Alerts</h2>
          <p className="text-white/60 text-sm">Real-time monitoring & notifications</p>
        </div>
        {activeAlerts.length > 0 && (
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex items-center gap-2 bg-red-500/20 border border-red-400/50 px-3 py-1 rounded-full"
          >
            <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
            <span className="text-red-400 text-sm font-medium">{activeAlerts.length} Active</span>
          </motion.div>
        )}
      </div>

      {/* Active Alerts */}
      {activeAlerts.length > 0 && (
        <div className="mb-6">
          <h3 className="text-white/80 text-sm font-semibold mb-3">Active Alerts</h3>
          <div className="space-y-3">
            <AnimatePresence>
              {activeAlerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                  className={`border rounded-xl p-4 ${getSeverityBg(alert.type)}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        <AlertTriangle size={20} className={getSeverityText(alert.type)} />
                      </motion.div>
                      <div>
                        <p className={`font-semibold ${getSeverityText(alert.type)}`}>{alert.type}</p>
                        <p className="text-white/60 text-xs mt-1">
                          {new Date(alert.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-mono ${getSeverityText(alert.type)}`}>
                      {alert.status}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* No Active Alerts */}
      {activeAlerts.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-8 bg-green-500/10 border border-green-400/30 rounded-xl mb-6"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-400/20 mb-3"
          >
            <Check size={24} className="text-green-400" />
          </motion.div>
          <p className="text-green-400 font-medium">System Operating Normally</p>
          <p className="text-white/60 text-sm mt-1">No active alerts detected</p>
        </motion.div>
      )}

      {/* Recent Alerts History */}
      {resolvedAlerts.length > 0 && (
        <div>
          <h3 className="text-white/80 text-sm font-semibold mb-3">Alert History</h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {resolvedAlerts.slice(-5).map(alert => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white/5 border border-white/10 rounded-lg p-2 text-xs"
              >
                <div className="flex justify-between items-center">
                  <span className="text-white/60">{alert.type}</span>
                  <span className="text-white/50 text-xs">
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
