"use client";

import { motion } from "framer-motion";
import { useSystem } from "../contexts/SystemContext";

interface TenantDeviceStatusProps {
  tenantId: string;
}

export default function TenantDeviceStatus({ tenantId }: TenantDeviceStatusProps) {
  const { tenants, settings } = useSystem();
  const tenant = tenants.find(t => t.id === tenantId);

  if (!tenant) {
    return null;
  }

  const statusItems = [
    {
      label: "Relay Status",
      value: tenant.relay ? "ARMED" : "DISARMED",
      icon: tenant.relay ? "🔒" : "🔓",
      normal: tenant.relay,
    },
    {
      label: "Voltage",
      value: `${tenant.voltage.toFixed(1)} V`,
      icon: "⚡",
      normal: tenant.voltage >= 210 && tenant.voltage <= 230,
    },
    {
      label: "Current",
      value: `${tenant.current.toFixed(3)} A`,
      icon: "🔌",
      normal: tenant.current < (settings.maxPowerThreshold / 220),
    },
    {
      label: "Power",
      value: `${tenant.power} W`,
      icon: "📊",
      normal: tenant.power <= settings.maxPowerThreshold,
    },
    {
      label: "Node Status",
      value: tenant.status === "SAFE" ? "CONNECTED" : "ALERT",
      icon: tenant.status === "SAFE" ? "📡" : "⚠️",
      normal: tenant.status === "SAFE",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card glass-card-hover p-6 rounded-2xl border border-white/20 shadow-xl"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-xl font-bold">Node Status</h2>
          <p className="text-white/60 text-sm">Real-time device metrics</p>
        </div>
      </div>

      {/* Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {statusItems.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            className={`p-4 rounded-xl border backdrop-blur-sm transition-all group cursor-pointer ${
              item.normal
                ? "glass-card border-green-400/30 hover:border-green-400/50"
                : "glass-card border-red-400/30 hover:border-red-400/50 hover:shadow-lg hover:shadow-red-400/10"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <motion.span 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-2xl"
              >
                {item.icon}
              </motion.span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className={`w-2.5 h-2.5 rounded-full ${
                  item.normal ? "bg-green-400 shadow-green-400/50" : "bg-red-400 shadow-red-400/50"
                } shadow-lg`}
              />
            </div>
            <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-2">{item.label}</p>
            <p className={`text-sm font-bold font-mono ${
              item.normal ? "text-green-400" : "text-red-400"
            }`}>
              {item.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* System Health Summary */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-6 rounded-xl border border-white/10 bg-gradient-to-r from-white/5 to-transparent"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/70 text-sm font-medium uppercase tracking-wider">System Health</p>
            <p className={`text-2xl font-bold mt-2 ${
              tenant.status === "SAFE" ? "text-green-400" : "text-red-400"
            }`}>
              {tenant.status === "SAFE" ? "✓ Nominal" : "⚠️ Alert"}
            </p>
          </div>
          <motion.div
            animate={{ 
              scale: tenant.status === "SAFE" ? [1, 1.05, 1] : [1, 1.15, 1],
              boxShadow: tenant.status === "SAFE" 
                ? ["0 0 0 0 rgba(16, 185, 129, 0.7)", "0 0 0 10px rgba(16, 185, 129, 0)"]
                : ["0 0 0 0 rgba(239, 68, 68, 0.7)", "0 0 0 10px rgba(239, 68, 68, 0)"]
            }}
            transition={{ repeat: Infinity, duration: 2 }}
            className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl border-2 ${
              tenant.status === "SAFE"
                ? "bg-green-400/10 border-green-400/50 text-green-400"
                : "bg-red-400/10 border-red-400/50 text-red-400"
            }`}
          >
            {tenant.status === "SAFE" ? "✓" : "⚠️"}
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
