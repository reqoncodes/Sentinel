"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useSystem } from "../contexts/SystemContext";
import { getTenantChartColor } from "../lib/tenantColors";
import { generateAggregatedData, TIME_FILTERS, type TimeFilter } from "../lib/analytics";

interface EnergyChartProps {
  timeFilter?: TimeFilter;
  tenantId?: string;
}

export default function EnergyChart({ timeFilter: initialFilter = "day", tenantId }: EnergyChartProps) {
  const { tenants } = useSystem();
  const [data, setData] = useState<any[]>([]);
  const [filter, setFilter] = useState<TimeFilter>(initialFilter);

  // Filter tenants if tenantId is provided
  const displayTenants = tenantId ? tenants.filter(t => t.id === tenantId) : tenants;

  useEffect(() => {
    // Generate aggregated data based on time filter
    const aggregatedData = generateAggregatedData(displayTenants, filter);
    setData(aggregatedData);

    // Update data every 2.5 seconds to simulate real-time updates
    const interval = setInterval(() => {
      setData(generateAggregatedData(displayTenants, filter));
    }, 2500);

    return () => clearInterval(interval);
  }, [displayTenants, filter]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card glass-card-hover p-6 rounded-2xl border border-white/20 shadow-xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-xl font-bold">Energy Analytics</h2>
          <p className="text-white/60 text-sm">Real-time consumption tracking</p>
        </div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-3 h-3 bg-cyan-400 rounded-full shadow-cyan-400/50 shadow-lg"
        />
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6">
        {TIME_FILTERS.map((f) => (
          <motion.button
            key={f.value}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
              filter === f.value
                ? "bg-gradient-to-r from-cyan-500/40 to-blue-500/40 border border-cyan-400/50 text-cyan-300 shadow-lg shadow-cyan-500/20"
                : "bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            {f.label}
          </motion.button>
        ))}
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis
            dataKey="label"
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
            cursor={{ stroke: "rgba(6, 182, 212, 0.3)" }}
          />
          <Legend
            wrapperStyle={{ color: "#cbd5e1" }}
            contentStyle={{
              backgroundColor: "rgba(15, 23, 42, 0.8)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
            }}
          />
          {displayTenants.map((tenant, index) => (
            <Line
              key={tenant.id}
              type="monotone"
              dataKey={tenant.name}
              stroke={getTenantChartColor(tenant.name)}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 6 }}
              isAnimationActive={true}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
