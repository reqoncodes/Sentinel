"use client";

import { Clock, Bell, Moon, Sun, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../contexts/ThemeContext";

interface TenantHeaderProps {
  tenantName?: string;
  isConnected?: boolean;
  onMenuClick?: () => void;
}

export default function TenantHeader({
  tenantName = "Tenant",
  isConnected = true,
  onMenuClick,
}: TenantHeaderProps) {
  const [currentTime, setCurrentTime] = useState<string>("");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setCurrentTime(new Date().toLocaleTimeString());
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-16 bg-gradient-to-r from-[#0f172a]/80 via-[#020617]/80 to-[#0a0e27]/80 border-b border-white/10 backdrop-blur-xl flex items-center justify-between px-4 sm:px-8 sticky top-0 z-40"
    >
      {/* Left Section - Tenant Info */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-3 min-w-0"
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          onClick={onMenuClick}
          className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </motion.button>
        <div>
          <h2 className="text-2xl font-bold text-white">{tenantName}</h2>
          <p className="text-white/60 text-xs">Energy Management Dashboard</p>
        </div>
      </motion.div>

      {/* Right Section - Status & Controls */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-3 sm:gap-6"
      >
        {/* Connection Status */}
        <div className="hidden sm:flex items-center gap-2 px-4 py-2 glass-card rounded-lg border border-white/10">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className={`w-2.5 h-2.5 rounded-full ${
              isConnected ? "bg-green-400 shadow-green-400/50" : "bg-red-400 shadow-red-400/50"
            } shadow-lg`}
          />
          <span className={`text-xs font-semibold ${isConnected ? "text-green-400" : "text-red-400"}`}>
            {isConnected ? "Connected" : "Offline"}
          </span>
        </div>

        {/* Live Indicator */}
        <div className="hidden md:flex items-center gap-2 px-4 py-2 glass-card rounded-lg border border-cyan-400/30">
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-2 h-2 bg-cyan-400 rounded-full"
          />
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Live</span>
        </div>

        {/* Current Time */}
        <div className="hidden lg:flex items-center gap-2 px-4 py-2 glass-card rounded-lg border border-white/10">
          <Clock size={16} className="text-white/70" />
          <span className="text-xs font-mono text-white/70">{currentTime}</span>
        </div>

        {/* Theme Toggle */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </motion.button>

        {/* Notification Bell */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
        >
          <Bell size={20} />
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full"
          />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
