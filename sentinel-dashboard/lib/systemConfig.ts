/**
 * Global System Configuration
 * Centralized admin settings that affect the entire system
 */

export interface SystemConfig {
  maxPowerThreshold: number; // Watts - alert threshold for power consumption
  electricityRate: number; // PHP per kWh
  autoShutdown: boolean; // Auto-shutdown relays on overload
  maintenanceMode: boolean; // Enable/disable maintenance mode
  notificationsEnabled: boolean; // Global notifications toggle
}

export const DEFAULT_SYSTEM_CONFIG: SystemConfig = {
  maxPowerThreshold: 800,
  electricityRate: 11,
  autoShutdown: true,
  maintenanceMode: false,
  notificationsEnabled: true,
};

/**
 * Calculate bill for given consumption
 * @param kwh Kilowatt-hours consumed
 * @param rate Electricity rate (PHP per kWh)
 * @returns Total bill in PHP
 */
export function calculateBill(kwh: number, rate: number): number {
  return kwh * rate;
}

/**
 * Format peso amount
 * @param amount Amount in PHP
 * @returns Formatted string
 */
export function formatPeso(amount: number): string {
  return `₱${amount.toFixed(2)}`;
}

/**
 * Check if power consumption exceeds threshold
 * @param power Current power in Watts
 * @param threshold Max power threshold in Watts
 * @returns Boolean indicating if over threshold
 */
export function isOverThreshold(power: number, threshold: number): boolean {
  return power > threshold;
}

/**
 * Get status badge based on power vs threshold
 * @param power Current power in Watts
 * @param threshold Max power threshold in Watts
 * @returns Status string: "SAFE" or "OVERLOAD"
 */
export function getPowerStatus(power: number, threshold: number): "SAFE" | "OVERLOAD" {
  return isOverThreshold(power, threshold) ? "OVERLOAD" : "SAFE";
}
