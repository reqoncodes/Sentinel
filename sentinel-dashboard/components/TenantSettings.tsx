"use client";

import { motion } from "framer-motion";
import { LogOut, Moon, Sun, User, Settings as SettingsIcon, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../contexts/AuthContext";
import { useSystem } from "../contexts/SystemContext";

interface TenantSettingsPageProps {
  tenantId: string;
}

export default function TenantSettings({ tenantId }: TenantSettingsPageProps) {
  const router = useRouter();
  const { logout } = useAuth();
  const { tenants, settings } = useSystem();
  const [isDarkMode, setIsDarkMode] = useState(true);
  const tenant = tenants.find(t => t.id === tenantId);

  useEffect(() => {
    const saved = localStorage.getItem("theme-mode");
    if (saved === "light") {
      setIsDarkMode(false);
    }
  }, []);

  const handleThemeToggle = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem("theme-mode", newMode ? "dark" : "light");
    document.documentElement.classList.toggle("light-mode", !newMode);
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  if (!tenant) {
    return null;
  }

  const settingsSections = [
    {
      title: "Account Information",
      icon: User,
      items: [
        { label: "Tenant ID", value: tenant.id },
        { label: "Username", value: tenant.username },
        { label: "Name", value: tenant.name },
        { label: "Status", value: tenant.status },
      ],
    },
    {
      title: "System Configuration",
      icon: SettingsIcon,
      items: [
        { label: "Electricity Rate", value: `₱${settings.electricityRate}/kWh` },
        { label: "Overload Threshold", value: `${settings.maxPowerThreshold} W` },
        { label: "Auto-Shutdown", value: settings.autoShutdown ? "Enabled" : "Disabled" },
      ],
    },
    {
      title: "Current Usage",
      icon: Zap,
      items: [
        { label: "Power Consumption", value: `${tenant.power} W` },
        { label: "Total Energy Used", value: `${tenant.kwh.toFixed(1)} kWh` },
        { label: "Estimated Bill", value: `₱${Math.round(tenant.kwh * settings.electricityRate)}` },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Theme Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl"
      >
        <h2 className="text-white text-xl font-bold mb-6">Display Settings</h2>

        <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
          <div className="flex items-center gap-3">
            {isDarkMode ? (
              <Moon className="text-cyan-400" size={24} />
            ) : (
              <Sun className="text-yellow-400" size={24} />
            )}
            <div>
              <p className="text-white font-medium">Theme</p>
              <p className="text-white/60 text-sm">{isDarkMode ? "Dark Mode" : "Light Mode"}</p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleThemeToggle}
            className="px-4 py-2 bg-cyan-500/30 border border-cyan-400/50 text-cyan-400 rounded-xl font-semibold hover:bg-cyan-500/40 transition-all"
          >
            {isDarkMode ? "Light" : "Dark"}
          </motion.button>
        </div>
      </motion.div>

      {/* Settings Sections */}
      {settingsSections.map((section, sectionIdx) => {
        const Icon = section.icon;
        return (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (sectionIdx + 1) * 0.1 }}
            className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <Icon className="text-cyan-400" size={24} />
              <h3 className="text-white text-lg font-bold">{section.title}</h3>
            </div>

            <div className="space-y-3">
              {section.items.map((item, itemIdx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (sectionIdx + 1) * 0.1 + itemIdx * 0.05 }}
                  className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all"
                >
                  <span className="text-white/80 font-medium">{item.label}</span>
                  <span className={`text-right font-mono ${
                    item.value.includes("₱") || item.value.includes("W") || item.value.includes("kWh")
                      ? "text-cyan-400"
                      : item.value === "SAFE" || item.value === "Enabled"
                        ? "text-green-400"
                        : item.value === "OVERLOAD" || item.value === "Disabled"
                          ? "text-red-400"
                          : "text-white"
                  }`}>
                    {item.value}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );
      })}

      {/* Logout Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogout}
          className="w-full py-4 px-6 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 rounded-2xl text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-red-500/20 transition-all"
        >
          <LogOut size={20} />
          Logout
        </motion.button>
      </motion.div>
    </div>
  );
}
