"use client";

import { motion } from "framer-motion";
import { useSystem } from "../contexts/SystemContext";
import { Clock, Globe, Link2, Zap, AlertCircle } from "lucide-react";

export default function GlobalSystemStatus() {
  const { tenants, alerts, activityLogs } = useSystem();

  const activeTenants = tenants.filter(t => t.relay).length;
  const alertCount = alerts.filter(a => a.status === "Active").length;
  const lastSync = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const systemOnline = tenants.length > 0;

  const statItems = [
    {
      label: "System Status",
      value: systemOnline ? "ONLINE" : "OFFLINE",
      icon: Globe,
      color: "from-green-500/40 to-emerald-500/40",
      borderColor: "border-green-400/40",
      textColor: systemOnline ? "text-green-400" : "text-red-400",
      pulse: systemOnline,
    },
    {
      label: "Connected Nodes",
      value: `${tenants.length}`,
      icon: Link2,
      color: "from-cyan-500/40 to-blue-500/40",
      borderColor: "border-cyan-400/40",
      textColor: "text-cyan-400",
    },
    {
      label: "Active Relays",
      value: `${activeTenants}/${tenants.length}`,
      icon: Zap,
      color: "from-amber-500/40 to-orange-500/40",
      borderColor: "border-amber-400/40",
      textColor: "text-amber-400",
    },
    {
      label: "Active Alerts",
      value: `${alertCount}`,
      icon: AlertCircle,
      color: alertCount > 0 ? "from-red-500/40 to-orange-500/40" : "from-green-500/40 to-emerald-500/40",
      borderColor: alertCount > 0 ? "border-red-400/40" : "border-green-400/40",
      textColor: alertCount > 0 ? "text-red-400" : "text-green-400",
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
          <h2 className="text-white text-xl font-bold">System Status</h2>
          <p className="text-white/60 text-sm">Real-time network overview</p>
        </div>
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex items-center gap-2 glass-card px-4 py-2 rounded-lg border border-white/10"
        >
          <Clock size={16} className="text-white/70" />
          <span className="text-xs font-mono text-white/70">Sync: {lastSync}</span>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {statItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -3 }}
              className={`relative glass-card glass-card-hover p-5 rounded-2xl border ${item.borderColor} shadow-xl overflow-hidden group`}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} />
              
              {/* Glow Effect */}
              <motion.div
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className={`absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-tl ${item.color} rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-300`}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 3, delay: index * 0.15 }}
                  >
                    <Icon size={24} className={item.textColor} />
                  </motion.div>
                  {item.pulse && (
                    <motion.div
                      animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="w-2.5 h-2.5 rounded-full bg-green-400 shadow-green-400/50 shadow-lg"
                    />
                  )}
                </div>
                <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-2">{item.label}</p>
                <p className={`text-2xl font-bold font-mono ${item.textColor}`}>
                  {item.value}
                </p>
              </div>

              {/* Bottom Accent Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
                className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color}`}
              />
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
