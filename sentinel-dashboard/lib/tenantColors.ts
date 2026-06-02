/**
 * Centralized Tenant Color Mapping
 * Ensures consistent color schemes across all components
 */

// Define color palette for tenants
const TENANT_COLORS: { [key: string]: { bg: string; border: string; text: string; chart: string } } = {
  "Tenant A": {
    bg: "bg-blue-500/10",
    border: "border-blue-400/20",
    text: "text-blue-400",
    chart: "#06b6d4",
  },
  "Tenant B": {
    bg: "bg-green-500/10",
    border: "border-green-400/20",
    text: "text-green-400",
    chart: "#22c55e",
  },
  "Tenant C": {
    bg: "bg-orange-500/10",
    border: "border-orange-400/20",
    text: "text-orange-400",
    chart: "#f97316",
  },
  "Tenant D": {
    bg: "bg-purple-500/10",
    border: "border-purple-400/20",
    text: "text-purple-400",
    chart: "#a855f7",
  },
};

const DEFAULT_COLOR = {
  bg: "bg-cyan-500/10",
  border: "border-cyan-400/20",
  text: "text-cyan-400",
  chart: "#06b6d4",
};

/**
 * Get consistent color scheme for a tenant
 * @param tenantName The name of the tenant
 * @returns Object with Tailwind classes and chart color
 */
export function getTenantColorScheme(tenantName: string) {
  return TENANT_COLORS[tenantName] || DEFAULT_COLOR;
}

/**
 * Get chart line color for a tenant
 * @param tenantName The name of the tenant
 * @returns Hex color code for charts
 */
export function getTenantChartColor(tenantName: string): string {
  return (TENANT_COLORS[tenantName]?.chart) || DEFAULT_COLOR.chart;
}

/**
 * Get text color class for a tenant
 * @param tenantName The name of the tenant
 * @returns Tailwind text color class
 */
export function getTenantTextColor(tenantName: string): string {
  return (TENANT_COLORS[tenantName]?.text) || DEFAULT_COLOR.text;
}

/**
 * Get background color class for a tenant
 * @param tenantName The name of the tenant
 * @returns Tailwind background color class
 */
export function getTenantBgColor(tenantName: string): string {
  return (TENANT_COLORS[tenantName]?.bg) || DEFAULT_COLOR.bg;
}

/**
 * Get border color class for a tenant
 * @param tenantName The name of the tenant
 * @returns Tailwind border color class
 */
export function getTenantBorderColor(tenantName: string): string {
  return (TENANT_COLORS[tenantName]?.border) || DEFAULT_COLOR.border;
}

/**
 * Get all configured tenant names
 */
export function getConfiguredTenants(): string[] {
  return Object.keys(TENANT_COLORS);
}

/**
 * Create a color-coded badge for a tenant
 */
export function getTenantBadgeColor(tenantName: string): string {
  const colors = getTenantColorScheme(tenantName);
  return colors.chart;
}
