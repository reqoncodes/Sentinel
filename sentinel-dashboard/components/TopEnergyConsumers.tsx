"use client";

import { motion } from "framer-motion";
import { useSystem } from "../contexts/SystemContext";
import { TrendingUp } from "lucide-react";
import { formatPeso, getTenantColor } from "../lib/formatters";

export default function TopEnergyConsumers() {
  const { tenants, settings } = useSystem();

  // Sort tenants by kWh consumption (descending)
  const sortedTenants = [...tenants]
    .sort((a, b) => b.kwh - a.kwh)
    .slice(0, 5);

  const maxKwh = Math.max(...sortedTenants.map(t => t.kwh), 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card glass-card-hover p-6 rounded-2xl border border-white/20 shadow-xl"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-xl font-bold">Top Energy Consumers</h2>
          <p className="text-white/60 text-sm">Ranked by consumption</p>
        </div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400/20 to-red-500/20 border border-orange-400/40 flex items-center justify-center"
        >
          <TrendingUp size={18} className="text-orange-400" />
        </motion.div>
      </div>

      <div className="space-y-4">
        {sortedTenants.map((tenant, index) => {
          const percentage = (tenant.kwh / maxKwh) * 100;
          const bill = tenant.kwh * settings.electricityRate;
          const tenantColor = getTenantColor(tenant.name);
          
          return (
            <motion.div
              key={tenant.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`space-y-2 p-4 glass-card rounded-xl border border-white/10 hover:border-opacity-50 transition-all duration-300 group`}
              style={{ borderColor: tenantColor.chart + '4d' }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2, delay: index * 0.2 }}
                    className="flex items-center justify-center w-8 h-8 rounded-full text-white text-xs font-bold"
                    style={{ background: `linear-gradient(135deg, ${tenantColor.chart}, ${tenantColor.chart}dd)` }}
                  >
                    #{index + 1}
                  </motion.div>
                  <div>
                    <p className="text-white font-semibold">{tenant.name}</p>
                    <p className="text-white/60 text-xs">{tenant.kwh.toFixed(2)} kWh usage</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg" style={{ color: tenantColor.chart }}>{formatPeso(bill)}</p>
                  <p className="text-white/50 text-xs font-mono">{percentage.toFixed(0)}% of max</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  className="h-full rounded-full shadow-lg"
                  style={{
                    background: `linear-gradient(90deg, ${tenantColor.chart}, ${tenantColor.chart}dd)`,
                    boxShadow: `0 0 16px ${tenantColor.chart}80`,
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 p-5 glass-card rounded-xl border border-white/10 bg-gradient-to-r from-white/5 to-transparent"
      >
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-2">Total Usage</p>
            <p className="text-cyan-400 font-bold text-xl">
              {tenants.reduce((sum, t) => sum + t.kwh, 0).toFixed(1)} <span className="text-sm">kWh</span>
            </p>
          </div>
          <div>
            <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-2">Total Billing</p>
            <p className="text-emerald-400 font-bold text-xl">
              {formatPeso(tenants.reduce((sum, t) => sum + (t.kwh * settings.electricityRate), 0))}
            </p>
          </div>
          <div>
            <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-2">Active</p>
            <p className="text-yellow-400 font-bold text-xl">
              {tenants.filter(t => t.relay).length}<span className="text-sm">/{tenants.length}</span>
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
