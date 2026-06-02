"use client";

import { motion } from "framer-motion";
import { useSystem } from "../contexts/SystemContext";
import { formatPeso } from "../lib/formatters";

export default function KPICards() {
  const { tenants } = useSystem();

  const totalEnergy = tenants.reduce((sum, tenant) => sum + tenant.kwh, 0);
  const activeTenants = tenants.filter(t => t.relay).length;
  const currentLoad = tenants.reduce((sum, tenant) => sum + tenant.power, 0);
  const systemStatus = tenants.some(t => t.status === "OVERLOAD") ? "WARNING" : "SAFE";
  const totalRevenue = tenants.reduce((sum, tenant) => sum + tenant.bill, 0);

  const cards = [
    {
      title: "Total Consumption",
      value: `${totalEnergy.toFixed(2)} kWh`,
      subtitle: "All-time energy usage",
      color: "from-cyan-500/40 to-blue-500/40",
      borderColor: "border-cyan-400/40",
      icon: "⚡",
      trend: "+12%",
    },
    {
      title: "Active Nodes",
      value: `${activeTenants}/${tenants.length}`,
      subtitle: "Smart Extension Nodes online",
      color: "from-emerald-500/40 to-green-500/40",
      borderColor: "border-emerald-400/40",
      icon: "🔌",
      trend: "Live",
    },
    {
      title: "Current Load",
      value: `${currentLoad.toFixed(0)} W`,
      subtitle: "System-wide power draw",
      color: "from-amber-500/40 to-orange-500/40",
      borderColor: "border-amber-400/40",
      icon: "⚙️",
      trend: "Active",
    },
    {
      title: "Billings",
      value: formatPeso(totalRevenue),
      subtitle: "Total billing amount",
      color: "from-violet-500/40 to-purple-500/40",
      borderColor: "border-violet-400/40",
      icon: "💰",
      trend: "+5.2%",
    },
    {
      title: "System Status",
      value: systemStatus,
      subtitle: "Overall health indicator",
      color: systemStatus === "SAFE" ? "from-green-500/40 to-emerald-500/40" : "from-red-500/40 to-orange-500/40",
      borderColor: systemStatus === "SAFE" ? "border-green-400/40" : "border-red-400/40",
      icon: systemStatus === "SAFE" ? "🛡️" : "⚠️",
      trend: systemStatus === "SAFE" ? "Nominal" : "Alert",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      {cards.map((card, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ scale: 1.03, y: -5 }}
          className={`relative glass-card glass-card-hover p-6 rounded-2xl border ${card.borderColor} shadow-xl overflow-hidden group`}
        >
          {/* Background Gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} />
          
          {/* Glow Effect */}
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className={`absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-tl ${card.color} rounded-full blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-300`}
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <motion.span 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 3, delay: i * 0.2 }}
                className="text-3xl"
              >
                {card.icon}
              </motion.span>
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  card.trend.includes("%") || card.trend === "Live" 
                    ? "bg-green-400/20 text-green-400 border border-green-400/30"
                    : card.trend === "Alert"
                    ? "bg-red-400/20 text-red-400 border border-red-400/30"
                    : "bg-cyan-400/20 text-cyan-400 border border-cyan-400/30"
                }`}
              >
                {card.trend}
              </motion.div>
            </div>

            <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-2">{card.title}</p>
            <h3 className="text-white text-2xl font-bold mb-1">{card.value}</h3>
            <p className="text-white/50 text-xs">{card.subtitle}</p>
          </div>

          {/* Bottom Accent Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: i * 0.1 + 0.5, duration: 0.8 }}
            className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${card.color}`}
          />
        </motion.div>
      ))}
    </div>
  );
}
