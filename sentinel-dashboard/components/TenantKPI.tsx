"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useSystem } from "../contexts/SystemContext";

interface TenantKPIProps {
  tenantId: string;
}

const AnimatedNumber = ({ value, decimals = 0, prefix = "", suffix = "" }: { value: number; decimals?: number; prefix?: string; suffix?: string }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 500;
    const startTime = Date.now();

    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      const current = start + (end - start) * progress;
      setDisplayValue(Math.round(current * Math.pow(10, decimals)) / Math.pow(10, decimals));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [value, decimals]);

  return <span>{prefix}{displayValue.toFixed(decimals)}{suffix}</span>;
};

export default function TenantKPI({ tenantId }: TenantKPIProps) {
  const { tenants } = useSystem();
  const tenant = tenants.find(t => t.id === tenantId);

  if (!tenant) {
    return null;
  }

  const estimatedBill = tenant.kwh * 11; // Using 11 as electricity rate

  const cards = [
    {
      title: "Current Consumption",
      value: tenant.power,
      unit: "W",
      icon: "⚡",
      color: "from-cyan-500/40 to-blue-500/40",
      borderColor: "border-cyan-400/40",
      trend: "Live",
      subtitle: "Real-time power draw",
    },
    {
      title: "Total Energy",
      value: tenant.kwh,
      unit: "kWh",
      icon: "🔋",
      decimals: 2,
      color: "from-emerald-500/40 to-green-500/40",
      borderColor: "border-emerald-400/40",
      trend: "Accumulating",
      subtitle: "All-time usage",
    },
    {
      title: "Estimated Bill",
      value: estimatedBill,
      unit: "₱",
      icon: "💰",
      prefix: "₱",
      color: "from-amber-500/40 to-orange-500/40",
      borderColor: "border-amber-400/40",
      trend: "Total",
      subtitle: "Billing amount",
    },
    {
      title: "Relay Status",
      value: tenant.relay ? "ARMED" : "DISARMED",
      unit: "",
      icon: tenant.relay ? "✓" : "✗",
      color: tenant.relay ? "from-green-500/40 to-emerald-500/40" : "from-red-500/40 to-orange-500/40",
      borderColor: tenant.relay ? "border-green-400/40" : "border-red-400/40",
      trend: tenant.relay ? "Active" : "Inactive",
      subtitle: "Protection state",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                  card.trend === "Live" || card.trend === "Active" 
                    ? "bg-green-400/20 text-green-400 border border-green-400/30"
                    : card.trend === "Inactive"
                    ? "bg-red-400/20 text-red-400 border border-red-400/30"
                    : "bg-cyan-400/20 text-cyan-400 border border-cyan-400/30"
                }`}
              >
                {card.trend}
              </motion.div>
            </div>

            <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-2">{card.title}</p>
            <div className="flex items-baseline gap-2 mb-1">
              {typeof card.value === "number" ? (
                <>
                  <h3 className="text-white text-2xl font-bold">
                    <AnimatedNumber
                      value={card.value}
                      decimals={card.decimals || 0}
                      prefix={card.prefix || ""}
                    />
                  </h3>
                  <p className="text-white/50 text-sm font-mono">{card.unit}</p>
                </>
              ) : (
                <h3 className={`text-white text-2xl font-bold ${
                  card.value === "ARMED" ? "text-green-400" : "text-red-400"
                }`}>
                  {card.value}
                </h3>
              )}
            </div>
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
