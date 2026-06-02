"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useSystem } from "../contexts/SystemContext";

type TimeFilter = "day" | "week" | "month";

interface TenantGraphProps {
  tenantId: string;
}

export default function TenantGraph({ tenantId }: TenantGraphProps) {
  const { tenants } = useSystem();
  const tenant = tenants.find(t => t.id === tenantId);
  const [data, setData] = useState<any[]>([]);
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("day");

  useEffect(() => {
    if (!tenant) return;

    let pointCount = 0;
    let intervalSize = 0;

    // Set correct data points and interval based on filter
    if (timeFilter === "day") {
      pointCount = 24; // 24 hours
      intervalSize = 60 * 60 * 1000; // 1 hour
    } else if (timeFilter === "week") {
      pointCount = 7; // 7 days
      intervalSize = 24 * 60 * 60 * 1000; // 1 day
    } else {
      // month
      pointCount = 4; // 4 weeks
      intervalSize = 7 * 24 * 60 * 60 * 1000; // 1 week
    }

    const formatLabel = (date: Date) => {
      if (timeFilter === "day") {
        return `${date.getHours().toString().padStart(2, "0")}:00`;
      } else if (timeFilter === "week") {
        return date.toLocaleDateString(undefined, { weekday: "short" });
      } else {
        // month - show week numbers
        const weekNumber = Math.ceil((date.getDate()) / 7);
        return `W${weekNumber}`;
      }
    };

    const generateData = () => {
      const now = new Date();
      return Array.from({ length: pointCount }).map((_, index) => {
        const time = new Date(now.getTime() - (pointCount - index - 1) * intervalSize);
        const baseLoad = tenant.relay ? 40 + Math.random() * 60 : 0;
        const spike = Math.random() < 0.1 ? Math.random() * 200 : 0;
        const power = Math.max(0, baseLoad + spike);

        return {
          time: formatLabel(time),
          power: Math.round(power * 10) / 10,
        };
      });
    };

    setData(generateData());

    const interval = setInterval(() => {
      setData(prev => {
        const next = [...prev.slice(1)];
        const now = new Date();
        const baseLoad = tenant.relay ? 40 + Math.random() * 60 : 0;
        const spike = Math.random() < 0.1 ? Math.random() * 200 : 0;
        const power = Math.max(0, baseLoad + spike);

        next.push({
          time: formatLabel(now),
          power: Math.round(power * 10) / 10,
        });

        return next;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [tenant, timeFilter]);

  if (!tenant) {
    return null;
  }

  const filterButtons: { label: string; value: TimeFilter }[] = [
    { label: "Day", value: "day" },
    { label: "Week", value: "week" },
    { label: "Month", value: "month" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card glass-card-hover p-6 rounded-2xl border border-white/20 shadow-xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-xl font-bold">Energy Consumption</h2>
          <p className="text-white/60 text-sm">Personal consumption tracking</p>
        </div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-3 h-3 bg-cyan-400 rounded-full shadow-cyan-400/50 shadow-lg"
        />
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6">
        {filterButtons.map(btn => (
          <motion.button
            key={btn.value}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setTimeFilter(btn.value)}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
              timeFilter === btn.value
                ? "bg-gradient-to-r from-cyan-500/40 to-blue-500/40 border border-cyan-400/50 text-cyan-300 shadow-lg shadow-cyan-500/20"
                : "bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            {btn.label}
          </motion.button>
        ))}
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis
            dataKey="time"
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
            formatter={(value: any) => [`${value} W`, "Power"]}
          />
          <Line
            type="monotone"
            dataKey="power"
            stroke="#06b6d4"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 6 }}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
