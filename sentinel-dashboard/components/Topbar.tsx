"use client";

import { LogOut, User, Bell, Search, Moon, Sun, Menu } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { useState } from "react";

export default function Topbar({ onMenuClick }: { onMenuClick?: () => void }) {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-16 bg-gradient-to-r from-[#0f172a]/80 via-[#020617]/80 to-[#0a0e27]/80 border-b border-white/10 backdrop-blur-xl flex items-center justify-between px-4 sm:px-8 sticky top-0 z-40"
    >
      {/* Left Section - Menu + Search */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-3 flex-1 min-w-0"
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

        <div className="relative group flex-1 max-w-md hidden sm:block">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-cyan-400 transition-colors" />
          <input
            type="text"
            placeholder="Search nodes, alerts, energy..."
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 group-hover:border-white/20 group-focus-within:border-cyan-400/50 rounded-lg text-white placeholder-white/40 focus:outline-none transition-all duration-300 text-sm"
          />
        </div>
      </motion.div>

      {/* Right Section - Icons & Profile */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-4 ml-8"
      >
        {/* Notification Bell */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
        >
          <Bell size={20} />
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full"
          />
        </motion.button>

        {/* Theme Toggle */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </motion.button>

        {/* Divider */}
        <div className="w-px h-6 bg-white/10" />

        {/* User Profile Section */}
        <div className="flex items-center gap-3 pl-4">
          <div className="text-right hidden sm:block">
            <p className="text-white font-semibold text-sm">{user?.username}</p>
            <p className="text-white/50 text-xs capitalize">{user?.role}</p>
          </div>
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="w-9 h-9 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-lg flex items-center justify-center border border-cyan-400/50 cursor-pointer hover:from-cyan-400/40 hover:to-blue-500/40 transition-all duration-300"
          >
            <User size={18} className="text-cyan-400" />
          </motion.div>
        </div>

        {/* Logout Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogout}
          className="p-2 text-red-400/70 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all duration-300"
          title="Logout"
        >
          <LogOut size={20} />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}