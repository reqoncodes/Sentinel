"use client";

import { Tenant, Alert } from "../contexts/SystemContext";

// Color palette for tenant visualization
const TENANT_COLORS = [
  { bg: "from-cyan-500/40", border: "border-cyan-400/40", text: "text-cyan-400", light: "cyan-400/20" },
  { bg: "from-emerald-500/40", border: "border-emerald-400/40", text: "text-emerald-400", light: "emerald-400/20" },
  { bg: "from-amber-500/40", border: "border-amber-400/40", text: "text-amber-400", light: "amber-400/20" },
  { bg: "from-violet-500/40", border: "border-violet-400/40", text: "text-violet-400", light: "violet-400/20" },
  { bg: "from-pink-500/40", border: "border-pink-400/40", text: "text-pink-400", light: "pink-400/20" },
  { bg: "from-blue-500/40", border: "border-blue-400/40", text: "text-blue-400", light: "blue-400/20" },
  { bg: "from-orange-500/40", border: "border-orange-400/40", text: "text-orange-400", light: "orange-400/20" },
  { bg: "from-green-500/40", border: "border-green-400/40", text: "text-green-400", light: "green-400/20" },
];

export function getTenantColor(index: number) {
  return TENANT_COLORS[index % TENANT_COLORS.length];
}

export function generateMockTenantData(
  id: string,
  username: string,
  password: string,
  fullName: string,
  email: string,
  phoneNumber: string,
  university: string,
  program: string
): Tenant {
  // Generate realistic starting values
  const baseKwh = 50 + Math.random() * 100; // 50-150 kWh
  const electricityRate = 11; // ₱ per kWh
  const baseBill = Math.round(baseKwh * electricityRate);
  const basePower = 30 + Math.random() * 70; // 30-100W
  
  return {
    id,
    username,
    password,
    name: fullName,
    email,
    phoneNumber,
    university,
    program,
    power: Math.round(basePower * 10) / 10,
    voltage: 220 + (Math.random() - 0.5) * 10,
    current: (basePower / 220) * (0.8 + Math.random() * 0.4),
    frequency: 60 + (Math.random() - 0.5) * 1,
    kwh: baseKwh,
    bill: baseBill,
    relay: true,
    status: "SAFE",
    alerts: [],
    colorIndex: 0, // Will be set by caller
  };
}

export function generateEnergyHistory(
  tenantId: string,
  days: number = 30
): Array<{ date: string; [key: string]: string | number }> {
  const history: Array<{ date: string; [key: string]: string | number }> = [];
  const baseValue = 50 + Math.random() * 100;
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    
    const value = Math.max(
      10,
      baseValue + (Math.random() - 0.5) * 40 + Math.sin(i * 0.3) * 20
    );
    
    history.push({
      date: dateStr,
      [tenantId]: Math.round(value * 10) / 10,
    });
  }
  
  return history;
}

export function mergeTenantHistories(
  allTenants: Tenant[],
  days: number = 30
): Array<{ date: string; [key: string]: string | number }> {
  const historyMap = new Map<string, { date: string; [key: string]: string | number }>();
  
  // Generate history for each tenant
  allTenants.forEach((tenant) => {
    const tenantHistory = generateEnergyHistory(tenant.id, days);
    tenantHistory.forEach((entry) => {
      const key = entry.date as string;
      if (!historyMap.has(key)) {
        historyMap.set(key, { date: key });
      }
      const existing = historyMap.get(key)!;
      existing[tenant.id] = entry[tenant.id];
    });
  });
  
  return Array.from(historyMap.values()).sort((a, b) => {
    const dateA = new Date(a.date as string);
    const dateB = new Date(b.date as string);
    return dateA.getTime() - dateB.getTime();
  });
}

export function generateConsumptionData(tenants: Tenant[]) {
  return tenants
    .sort((a, b) => b.kwh - a.kwh)
    .slice(0, 8)
    .map((tenant) => ({
      name: tenant.name,
      consumption: Math.round(tenant.kwh * 10) / 10,
      tenantId: tenant.id,
    }));
}

export function generateBillingComparison(tenants: Tenant[]) {
  return tenants
    .sort((a, b) => b.bill - a.bill)
    .slice(0, 8)
    .map((tenant) => ({
      name: tenant.name,
      amount: tenant.bill,
      tenantId: tenant.id,
    }));
}

export function persistSystemData(
  tenants: Tenant[],
  settings: any,
  profiles: any,
  logs: any
) {
  try {
    localStorage.setItem("sentinel-tenants", JSON.stringify(tenants));
    localStorage.setItem("sentinel-settings", JSON.stringify(settings));
    localStorage.setItem("sentinel-profiles", JSON.stringify(profiles));
    localStorage.setItem("sentinel-logs", JSON.stringify(logs));
  } catch (error) {
    console.error("Failed to persist system data:", error);
  }
}

export function loadSystemData(): {
  tenants: Tenant[] | null;
  settings: any | null;
  profiles: any | null;
  logs: any | null;
} {
  try {
    return {
      tenants: localStorage.getItem("sentinel-tenants")
        ? JSON.parse(localStorage.getItem("sentinel-tenants")!)
        : null,
      settings: localStorage.getItem("sentinel-settings")
        ? JSON.parse(localStorage.getItem("sentinel-settings")!)
        : null,
      profiles: localStorage.getItem("sentinel-profiles")
        ? JSON.parse(localStorage.getItem("sentinel-profiles")!)
        : null,
      logs: localStorage.getItem("sentinel-logs")
        ? JSON.parse(localStorage.getItem("sentinel-logs")!)
        : null,
    };
  } catch (error) {
    console.error("Failed to load system data:", error);
    return { tenants: null, settings: null, profiles: null, logs: null };
  }
}

// Extend Tenant interface with colorIndex for UI
declare global {
  interface Tenant {
    colorIndex?: number;
  }
}
