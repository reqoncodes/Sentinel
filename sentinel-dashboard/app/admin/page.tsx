"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import KPICards from "../../components/KPICards";
import EnergyChart from "../../components/EnergyChart";
import TenantChart from "../../components/TenantChart";
import GlobalSystemStatus from "../../components/GlobalSystemStatus";
import TopEnergyConsumers from "../../components/TopEnergyConsumers";
import ActivityLogs from "../../components/ActivityLogs";
import ExportReports from "../../components/ExportReports";
import { motion } from "framer-motion";
import { useAuth } from "../../contexts/AuthContext";
import { useSystem } from "../../contexts/SystemContext";
import { formatPeso } from "../../lib/formatters";
import DashboardLayout from "../../components/DashboardLayout";

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { tenants, alerts } = useSystem();
  const activeAlerts = alerts.filter(alert => alert.status === "Active");

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/");
    }
  }, [user, router]);

  if (!user || user.role !== "admin") {
    return (
      <div className="bg-gradient-to-br from-[#0f172a] to-[#020617] min-h-screen flex items-center justify-center">
        <div className="text-white">Access Denied</div>
      </div>
    );
  }

  const totalRevenue = tenants.reduce((sum, tenant) => sum + tenant.bill, 0);
  const totalConsumption = tenants.reduce((sum, tenant) => sum + tenant.kwh, 0);
  const activeTenants = tenants.filter(t => t.relay).length;
  const currentLoad = tenants.reduce((sum, tenant) => sum + tenant.power, 0);

  return (
    <DashboardLayout
      variant="admin"
      renderSidebar={({ collapsed, mobileOpen, closeMobile }) => (
        <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} closeMobile={closeMobile} />
      )}
      renderTopbar={({ onMenuClick }) => <Topbar onMenuClick={onMenuClick} />}
    >
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-8 space-y-8">
            {/* Page Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between"
            >
              <div>
                <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Dashboard
                </h1>
                <p className="text-white/60">Monitor and manage your SENTINEL smart extension nodes</p>
              </div>
              {activeAlerts.length > 0 && (
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="flex items-center gap-2 glass-card px-4 py-2 rounded-xl text-red-400 text-sm font-semibold border-red-400/50"
                >
                  <motion.div 
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-2.5 h-2.5 bg-red-400 rounded-full" 
                  />
                  {activeAlerts.length} Active Alert{activeAlerts.length > 1 ? 's' : ''}
                </motion.div>
              )}
            </motion.div>

            {/* KPI Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <KPICards />
            </motion.div>

            {/* System Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <GlobalSystemStatus />
            </motion.div>

            {/* Analytics Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <EnergyChart />
                </div>
                <div>
                  <TenantChart />
                </div>
              </div>
            </motion.div>

            {/* Top Energy Consumers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <TopEnergyConsumers />
            </motion.div>

            {/* Export & Logs Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-8"
            >
              <ExportReports />
              <ActivityLogs maxItems={15} />
            </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}