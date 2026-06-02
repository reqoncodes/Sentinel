"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import EnergyChart from "../../components/EnergyChart";
import { motion } from "framer-motion";
import { useSystem } from "../../contexts/SystemContext";
import { TrendingUp, Zap, BarChart3 } from "lucide-react";
import { type TimeFilter } from "../../lib/analytics";
import DashboardLayout from "../../components/DashboardLayout";

export default function EnergyPage() {
  const { tenants } = useSystem();
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("day");

  const totalBuildingConsumption = tenants.reduce((sum, tenant) => sum + tenant.power, 0);
  const averageConsumption = totalBuildingConsumption / tenants.length;
  const peakConsumption = Math.max(...tenants.map(t => t.power));

  const filters = [
    { key: "hour" as TimeFilter, label: "Hour", active: timeFilter === "hour" },
    { key: "day" as TimeFilter, label: "Day", active: timeFilter === "day" },
    { key: "week" as TimeFilter, label: "Week", active: timeFilter === "week" },
    { key: "month" as TimeFilter, label: "Month", active: timeFilter === "month" },
  ];

  return (
    <DashboardLayout
      variant="admin"
      renderSidebar={({ collapsed, mobileOpen, closeMobile }) => (
        <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} closeMobile={closeMobile} />
      )}
      renderTopbar={({ onMenuClick }) => <Topbar onMenuClick={onMenuClick} />}
    >
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-8"
          >
            <h1 className="text-3xl font-bold text-white bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Energy Analytics
            </h1>

            <div className="flex gap-2">
              {filters.map((filter) => (
                <motion.button
                  key={filter.key}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setTimeFilter(filter.key)}
                  className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                    filter.active
                      ? "bg-cyan-500/20 border border-cyan-400/50 text-cyan-400"
                      : "bg-white/10 hover:bg-white/20 text-white/80"
                  }`}
                >
                  {filter.label}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <Zap className="text-cyan-400" size={24} />
                <div>
                  <h3 className="text-white/80 text-sm">Building Total</h3>
                  <p className="text-2xl font-bold text-white">{totalBuildingConsumption} W</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="text-green-400" size={24} />
                <div>
                  <h3 className="text-white/80 text-sm">Average per Tenant</h3>
                  <p className="text-2xl font-bold text-white">{averageConsumption.toFixed(0)} W</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <BarChart3 className="text-yellow-400" size={24} />
                <div>
                  <h3 className="text-white/80 text-sm">Peak Consumption</h3>
                  <p className="text-2xl font-bold text-white">{peakConsumption} W</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <EnergyChart timeFilter={timeFilter} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl"
            >
              <h2 className="text-white text-xl font-bold mb-4">Tenant Breakdown</h2>
              <div className="space-y-4">
                {tenants.map((tenant, index) => (
                  <motion.div
                    key={tenant.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-3 bg-white/5 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        tenant.status === "SAFE" ? "bg-green-400" : "bg-yellow-400"
                      }`} />
                      <span className="text-white font-medium">{tenant.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-bold">{tenant.power} W</div>
                      <div className="text-white/60 text-sm">{tenant.kwh.toFixed(1)} kWh</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}