/**
 * Energy Analytics Aggregation Utilities
 * Centralizes data aggregation logic for consistent filtering and calculations
 */

export type TimeFilter = "hour" | "day" | "week" | "month";

export interface AggregatedDataPoint {
  label: string;
  [tenantName: string]: number | string;
}

/**
 * Get date label based on filter type
 */
function getDateLabel(date: Date, filterType: TimeFilter): string {
  if (filterType === "hour") {
    return `${date.getHours().toString().padStart(2, "0")}:00`;
  } else if (filterType === "day") {
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  } else if (filterType === "week") {
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  } else {
    return date.toLocaleDateString(undefined, { month: "short" });
  }
}

/**
 * Generate aggregated energy data based on time filter
 * @param tenants Array of tenant objects with power/kwh data
 * @param timeFilter The time period to aggregate
 * @returns Array of aggregated data points
 */
export function generateAggregatedData(
  tenants: any[],
  timeFilter: TimeFilter
): AggregatedDataPoint[] {
  const data: AggregatedDataPoint[] = [];
  const now = new Date();
  now.setHours(0, 0, 0, 0); // Reset to start of day for consistent calculations

  if (timeFilter === "hour") {
    // Hour view: 24 hourly intervals for today
    for (let i = 0; i < 24; i++) {
      const time = new Date(now);
      time.setHours(i, 0, 0, 0);
      
      const point: AggregatedDataPoint = { label: getDateLabel(time, timeFilter) };
      
      tenants.forEach((tenant) => {
        const baseLoad = tenant.power * (i >= 9 && i <= 17 ? 1.2 : 0.8);
        const variance = Math.floor(Math.random() * 100 - 50);
        point[tenant.name] = Math.max(0, Math.round(baseLoad + variance));
      });
      
      data.push(point);
    }
  } else if (timeFilter === "day") {
    // Day view: Last 7 days (May 13-19 if today is May 19)
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      
      const point: AggregatedDataPoint = { label: getDateLabel(date, timeFilter) };
      
      tenants.forEach((tenant) => {
        const dayOfWeek = date.getDay();
        const baseFactor = dayOfWeek === 0 || dayOfWeek === 6 ? 0.9 : 1.0; // Lower on weekends
        const baseLoad = tenant.power * baseFactor * (Math.random() * 0.4 + 0.8);
        point[tenant.name] = Math.max(0, Math.round(baseLoad));
      });
      
      data.push(point);
    }
  } else if (timeFilter === "week") {
    // Week view: Last 2 weeks (weekly aggregation)
    // Each point represents one week
    for (let i = 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - (i * 7));
      
      const point: AggregatedDataPoint = { label: getDateLabel(date, timeFilter) };
      
      tenants.forEach((tenant) => {
        // Weekly aggregation - average of week
        const weekLoad = tenant.power * 7 * (Math.random() * 0.2 + 0.9);
        point[tenant.name] = Math.max(0, Math.round(weekLoad));
      });
      
      data.push(point);
    }
  } else {
    // Month view: Last 3 months
    for (let i = 2; i >= 0; i--) {
      const date = new Date(now);
      date.setMonth(date.getMonth() - i);
      date.setDate(1); // First day of month
      
      const point: AggregatedDataPoint = { label: getDateLabel(date, timeFilter) };
      
      tenants.forEach((tenant) => {
        // Monthly aggregation - 30 days average
        const monthLoad = tenant.power * 30 * (Math.random() * 0.15 + 0.85);
        point[tenant.name] = Math.max(0, Math.round(monthLoad));
      });
      
      data.push(point);
    }
  }

  return data;
}

/**
 * Get filter configuration for UI buttons
 */
export const TIME_FILTERS = [
  { label: "Hours", value: "hour" as TimeFilter },
  { label: "Day", value: "day" as TimeFilter },
  { label: "Week", value: "week" as TimeFilter },
  { label: "Month", value: "month" as TimeFilter },
];

/**
 * Calculate summary statistics for consumption data
 */
export function calculateConsumptionStats(data: AggregatedDataPoint[], tenantNames: string[]) {
  let totalConsumption = 0;
  let maxConsumption = 0;
  let minConsumption = Infinity;

  data.forEach((point) => {
    tenantNames.forEach((name) => {
      const value = (point[name] as number) || 0;
      totalConsumption += value;
      maxConsumption = Math.max(maxConsumption, value);
      minConsumption = Math.min(minConsumption, value);
    });
  });

  const averageConsumption = totalConsumption / (data.length * tenantNames.length);

  return {
    total: Math.round(totalConsumption),
    average: Math.round(averageConsumption),
    max: maxConsumption,
    min: minConsumption === Infinity ? 0 : minConsumption,
  };
}

