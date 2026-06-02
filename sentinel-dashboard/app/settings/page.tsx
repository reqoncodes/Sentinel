"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import { motion } from "framer-motion";
import { useAuth } from "../../contexts/AuthContext";
import { useSystem } from "../../contexts/SystemContext";
import { useTheme } from "../../contexts/ThemeContext";
import { Settings as SettingsIcon, Power, Moon, Sun } from "lucide-react";
import DashboardLayout from "../../components/DashboardLayout";

export default function SettingsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { settings, updateSettings } = useSystem();
  const { theme, toggleTheme } = useTheme();
  const [localSettings, setLocalSettings] = useState(settings);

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

  const handleSave = () => {
    updateSettings(localSettings);
  };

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
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-white mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            System Settings
          </motion.h1>

          <div className="max-w-2xl mx-auto space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <SettingsIcon className="text-cyan-400" size={24} />
                <h2 className="text-xl font-bold text-white">System Configuration</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Max Power Threshold (W)
                  </label>
                  <input
                    type="number"
                    value={localSettings.maxPowerThreshold}
                    onChange={(e) => setLocalSettings(prev => ({
                      ...prev,
                      maxPowerThreshold: parseInt(e.target.value) || 800
                    }))}
                    className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                  <p className="text-white/50 text-xs mt-2">Default overload detection threshold</p>
                </div>

                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Max Watt Limit (W)
                  </label>
                  <input
                    type="number"
                    value={localSettings.maxWattLimit}
                    onChange={(e) => setLocalSettings(prev => ({
                      ...prev,
                      maxWattLimit: parseInt(e.target.value) || 1000
                    }))}
                    className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                  <p className="text-white/50 text-xs mt-2">Maximum safe watt limit for all nodes</p>
                </div>

                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Electricity Rate (₱ per kWh)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={localSettings.electricityRate}
                    onChange={(e) => setLocalSettings(prev => ({
                      ...prev,
                      electricityRate: parseFloat(e.target.value) || 11
                    }))}
                    className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Power className="text-yellow-400" size={20} />
                    <div>
                      <div className="text-white font-medium">Auto Shutdown on Overload</div>
                      <div className="text-white/60 text-sm">Automatically turn off relay when overload detected</div>
                    </div>
                  </div>
                  <button
                    onClick={() => setLocalSettings(prev => ({
                      ...prev,
                      autoShutdown: !prev.autoShutdown
                    }))}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      localSettings.autoShutdown ? 'bg-green-500' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        localSettings.autoShutdown ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSave}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 px-6 py-3 rounded-xl text-white font-bold transition-all duration-300 shadow-lg shadow-cyan-500/25"
                >
                  Save Settings
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <Sun className="text-yellow-400" size={24} />
                <h2 className="text-xl font-bold text-white">Appearance</h2>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-3">
                    {theme === "dark" ? (
                      <Moon className="text-purple-400" size={20} />
                    ) : (
                      <Sun className="text-yellow-400" size={20} />
                    )}
                    <div>
                      <div className="text-white font-medium">Dark Mode</div>
                      <div className="text-white/60 text-sm">Enable dark theme across the system</div>
                    </div>
                  </div>
                  <button
                    onClick={toggleTheme}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      theme === "dark" ? 'bg-cyan-500' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        theme === "dark" ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl"
            >
              <h3 className="text-white font-bold mb-4">Current Settings</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/80">Threshold:</span>
                  <span className="text-white font-medium">{settings.maxPowerThreshold} W</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/80">Rate:</span>
                  <span className="text-white font-medium">₱{settings.electricityRate}/kWh</span>
                </div>
                <div className="flex justify-between col-span-2">
                  <span className="text-white/80">Auto Shutdown:</span>
                  <span className={`font-medium ${settings.autoShutdown ? 'text-green-400' : 'text-red-400'}`}>
                    {settings.autoShutdown ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}