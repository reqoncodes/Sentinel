"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from "recharts";
import { motion } from "framer-motion";
import { useSystem } from "../contexts/SystemContext";
import { getTenantChartColor } from "../lib/tenantColors";

export default function TenantChart() {
  const { tenants } = useSystem();

  const data = tenants.map(tenant => ({
    name: tenant.name,
    power: tenant.power,
    kwh: tenant.kwh,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 }}
      className="glass-card glass-card-hover p-6 rounded-2xl border border-white/20 shadow-xl"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-xl font-bold">Consumption Comparison</h2>
          <p className="text-white/60 text-sm">Current node power usage</p>
        </div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-3 h-3 bg-cyan-400 rounded-full shadow-cyan-400/50 shadow-lg"
        />
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis 
            dataKey="name" 
            stroke="#94a3b8" 
            fontSize={12}
            style={{ color: "rgba(255,255,255,0.6)" }}
          />
          <YAxis 
            stroke="#94a3b8" 
            fontSize={12}
            style={{ color: "rgba(255,255,255,0.6)" }}
            label={{ value: "Watts (W)", angle: -90, position: "insideLeft", offset: 10 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15, 23, 42, 0.95)",
              border: "1px solid rgba(6, 182, 212, 0.3)",
              borderRadius: "12px",
              color: "white",
              boxShadow: "0 8px 32px rgba(6, 182, 212, 0.1)",
            }}
            cursor={{ fill: "rgba(6, 182, 212, 0.1)" }}
            formatter={(value) => [`${value} W`, "Power"]}
          />
          <Bar 
            dataKey="power"
            radius={[8, 8, 0, 0]}
            isAnimationActive={true}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getTenantChartColor(entry.name)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
