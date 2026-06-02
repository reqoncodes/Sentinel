"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import TenantSidebar from "../../../components/TenantSidebar";
import TenantHeader from "../../../components/TenantHeader";
import TenantKPI from "../../../components/TenantKPI";
import TenantGraph from "../../../components/TenantGraph";
import TenantBilling from "../../../components/TenantBilling";
import TenantAlerts from "../../../components/TenantAlerts";
import TenantDeviceStatus from "../../../components/TenantDeviceStatus";
import ActivityLogs from "../../../components/ActivityLogs";
import { motion } from "framer-motion";
import { useAuth } from "../../../contexts/AuthContext";
import { useSystem } from "../../../contexts/SystemContext";
import DashboardLayout from "../../../components/DashboardLayout";

export default function TenantDashboardPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const { tenants } = useSystem();
  const [tenant, setTenant] = useState<any>(null);

  useEffect(() => {
    if (!user) {
      router.push("/");
      return;
    }

    if (user.role !== "admin" && user.username !== params.id) {
      router.push(`/tenant/${user.username}`);
      return;
    }

    const tenantData = tenants.find(t => t.username === params.id);
    if (tenantData) {
      setTenant(tenantData);
    }
  }, [user, params.id, tenants, router]);

  if (!tenant) {
    return (
      <div className="bg-gradient-to-br from-[#0f172a] to-[#020617] min-h-screen flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <DashboardLayout
      variant="tenant"
      renderSidebar={({ collapsed, mobileOpen, closeMobile }) => (
        <TenantSidebar
          tenantId={tenant.username}
          collapsed={collapsed}
          mobileOpen={mobileOpen}
          closeMobile={closeMobile}
        />
      )}
      renderTopbar={({ onMenuClick }) => (
        <TenantHeader tenantName={tenant.name} isConnected={true} onMenuClick={onMenuClick} />
      )}
    >
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-8 space-y-8">
          {/* Page Title */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between"
          >
            <h1 className="text-3xl font-bold text-white bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Dashboard
            </h1>
          </motion.div>

          {/* KPI Cards */}
          <TenantKPI tenantId={tenant.id} />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Energy Graph */}
            <div className="lg:col-span-2">
              <TenantGraph tenantId={tenant.id} />
            </div>

            {/* Right Column - Billing */}
            <div>
              <TenantBilling tenantId={tenant.id} />
            </div>
          </div>

          {/* Alerts Section */}
          <TenantAlerts tenantId={tenant.id} />

          {/* Device Status Panel */}
          <TenantDeviceStatus tenantId={tenant.id} />

          {/* Activity Logs */}
          <ActivityLogs tenantId={tenant.id} maxItems={10} />
        </div>
      </div>
    </DashboardLayout>
  );
}