/**
 * Format currency as Philippine Peso with comma separators
 * @param value - The numeric value to format
 * @returns Formatted string (e.g., "₱1,250.50")
 */
export const formatPeso = (value: number): string => {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

/**
 * Assign consistent color for tenant
 * @param tenantName - Name of the tenant
 * @returns Color class string
 */
export const getTenantColor = (tenantName: string): {
  bg: string;
  border: string;
  text: string;
  chart: string;
} => {
  const colorMap: Record<
    string,
    { bg: string; border: string; text: string; chart: string }
  > = {
    "Tenant A": {
      bg: "from-cyan-500/40 to-blue-500/40",
      border: "border-cyan-400/40",
      text: "text-cyan-400",
      chart: "#06b6d4",
    },
    "Tenant B": {
      bg: "from-green-500/40 to-emerald-500/40",
      border: "border-green-400/40",
      text: "text-green-400",
      chart: "#10b981",
    },
    "Tenant C": {
      bg: "from-orange-500/40 to-amber-500/40",
      border: "border-orange-400/40",
      text: "text-orange-400",
      chart: "#f97316",
    },
    "Tenant D": {
      bg: "from-purple-500/40 to-violet-500/40",
      border: "border-purple-400/40",
      text: "text-purple-400",
      chart: "#a855f7",
    },
  };

  return (
    colorMap[tenantName] || {
      bg: "from-slate-500/40 to-gray-500/40",
      border: "border-slate-400/40",
      text: "text-slate-400",
      chart: "#64748b",
    }
  );
};
