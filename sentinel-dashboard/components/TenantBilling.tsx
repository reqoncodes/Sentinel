"use client";

import { motion } from "framer-motion";
import { useSystem } from "../contexts/SystemContext";
import { useEffect, useState } from "react";
import { DollarSign, Zap } from "lucide-react";

interface TenantBillingProps {
  tenantId: string;
}

const AnimatedNumber = ({ value, decimals = 2 }: { value: number; decimals?: number }) => {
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

  return <span>{displayValue.toFixed(decimals)}</span>;
};

export default function TenantBilling({ tenantId }: TenantBillingProps) {
  const { tenants, settings } = useSystem();
  const tenant = tenants.find(t => t.id === tenantId);

  if (!tenant) {
    return null;
  }

  const estimatedBill = tenant.kwh * settings.electricityRate;
  const billingProgress = Math.min((tenant.kwh / 1000) * 100, 100); // Assuming 1000 kWh is the threshold

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card glass-card-hover p-6 rounded-2xl border border-white/20 shadow-xl"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-xl font-bold">Billing & Usage</h2>
          <p className="text-white/60 text-sm">Cost estimation & consumption tracking</p>
        </div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400/20 to-orange-500/20 border border-amber-400/40 flex items-center justify-center"
        >
          <DollarSign size={18} className="text-amber-400" />
        </motion.div>
      </div>

      <div className="space-y-6">
        {/* Current kWh Usage with Progress */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-white/80 font-semibold text-sm uppercase tracking-wider">Energy Consumption</span>
            <motion.span 
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-white text-lg font-mono font-bold"
            >
              <AnimatedNumber value={tenant.kwh} decimals={2} /> kWh
            </motion.span>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative h-3 bg-white/10 rounded-full overflow-hidden border border-white/10"
          >
            <motion.div
              animate={{ width: `${Math.min((tenant.kwh / 500) * 100, 100)}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-emerald-400 to-green-500 rounded-full shadow-lg shadow-green-400/50"
            />
          </motion.div>
          <div className="flex justify-between text-xs text-white/50 font-mono">
            <span>0 kWh</span>
            <span>500 kWh</span>
          </div>
        </div>

        {/* Billing Details Grid */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            className="glass-card p-4 rounded-xl border border-white/10 hover:border-cyan-400/30 transition-all duration-300"
          >
            <div className="flex items-center gap-2 mb-2">
              <Zap size={16} className="text-cyan-400" />
              <span className="text-white/70 text-xs font-medium uppercase">Rate</span>
            </div>
            <p className="text-white text-2xl font-bold">
              <span className="text-lg">₱</span><span className="font-mono">{settings.electricityRate}</span>
            </p>
            <p className="text-white/50 text-xs mt-1">/kWh</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            className="glass-card p-4 rounded-xl border border-white/10 hover:border-orange-400/30 transition-all duration-300"
          >
            <div className="flex items-center gap-2 mb-2">
              <Zap size={16} className="text-orange-400" />
              <span className="text-white/70 text-xs font-medium uppercase">Max Threshold</span>
            </div>
            <p className="text-white text-2xl font-bold font-mono">{settings.maxPowerThreshold}</p>
            <p className="text-white/50 text-xs mt-1">Watts</p>
          </motion.div>
        </div>

        {/* Estimated Total Bill - Highlighted */}
        <motion.div
          whileHover={{ scale: 1.02, y: -2 }}
          className="relative bg-gradient-to-br from-amber-500/30 to-orange-500/20 border border-amber-400/50 rounded-xl p-6 overflow-hidden group cursor-pointer"
        >
          {/* Glow Effect */}
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-tl from-amber-500/30 to-orange-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"
          />

          <div className="relative z-10">
            <p className="text-white/80 font-semibold text-sm uppercase tracking-wider mb-2">Estimated Total Bill</p>
            <div className="flex items-baseline gap-1">
              <p className="text-amber-400 text-4xl font-bold">₱</p>
              <p className="text-white text-4xl font-bold font-mono">
                <AnimatedNumber value={estimatedBill} decimals={2} />
              </p>
            </div>
            <p className="text-white/50 text-xs mt-3">Based on current consumption and electricity rate</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
