"use client";

import { Home, Zap, BarChart3, AlertTriangle, Settings, LogOut, User, Users } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";

const navItems = [
  { icon: Home, label: "Dashboard", path: "/admin", color: "text-cyan-400" },
  { icon: Zap, label: "Smart Nodes", path: "/tenants", color: "text-cyan-400" },
  { icon: BarChart3, label: "Energy", path: "/energy", color: "text-cyan-400" },
  { icon: AlertTriangle, label: "Alerts", path: "/alerts", color: "text-red-400" },
];

const settingsItems = [
  { icon: Users, label: "Accounts", path: "/admin/accounts", color: "text-cyan-400" },
  { icon: Settings, label: "Settings", path: "/settings", color: "text-cyan-400" },
];

const profileItems = [
  { icon: User, label: "Profile", path: "/admin/profile", color: "text-cyan-400" },
];

export default function Sidebar({
  collapsed = false,
  mobileOpen = false,
  closeMobile,
}: {
  collapsed?: boolean;
  mobileOpen?: boolean;
  closeMobile?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const navigate = (path: string) => {
    router.push(path);
    if (mobileOpen) closeMobile?.();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 }}
      className={[
        "h-dvh w-full bg-gradient-to-b from-[#0f172a]/95 via-[#0a0e27]/95 to-[#020617]/95 text-white",
        "flex flex-col border-r border-white/10 backdrop-blur-xl",
        collapsed ? "p-4 gap-6" : "p-6 gap-8",
      ].join(" ")}
    >
      {/* Logo Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={collapsed ? "mb-2" : "mb-4"}
      >
        <div className="flex items-center gap-3 mb-2">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold"
          >
            S
          </motion.div>
          {!collapsed && (
            <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              SENTINEL
            </h1>
            <p className="text-xs text-white/50">Smart Extension System</p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-6">
        {/* Main Navigation */}
        <div>
          {!collapsed && (
            <p className="text-xs uppercase font-semibold text-white/40 mb-4 px-3">
              Navigation
            </p>
          )}
          <div className="flex flex-col gap-2">
            {navItems.map((item, index) => {
              const isActive = pathname === item.path || (pathname.includes("/admin") && item.path === "/admin");
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.08 }}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-300 group ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/20 border border-cyan-400/50 shadow-lg shadow-cyan-500/20"
                      : "hover:bg-white/10 hover:border border-white/5"
                  }`}
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon 
                    size={20} 
                    className={`transition-colors duration-300 ${isActive ? item.color : "text-white/60 group-hover:text-white"}`} 
                  />
                  {!collapsed && (
                    <span
                      className={`font-medium text-sm transition-colors ${
                        isActive ? "text-white" : "text-white/70 group-hover:text-white"
                      }`}
                    >
                      {item.label}
                    </span>
                  )}
                  {isActive && !collapsed && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="w-2 h-2 bg-cyan-400 rounded-full ml-auto"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Management Section */}
        <div>
          {!collapsed && (
            <p className="text-xs uppercase font-semibold text-white/40 mb-4 px-3">
              Management
            </p>
          )}
          <div className="flex flex-col gap-2">
            {settingsItems.map((item, index) => {
              const isActive = pathname === item.path;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + index * 0.08 }}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-300 group ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/20 border border-cyan-400/50 shadow-lg shadow-cyan-500/20"
                      : "hover:bg-white/10 hover:border border-white/5"
                  }`}
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon 
                    size={20} 
                    className={`transition-colors duration-300 ${isActive ? item.color : "text-white/60 group-hover:text-white"}`} 
                  />
                  {!collapsed && (
                    <span
                      className={`font-medium text-sm transition-colors ${
                        isActive ? "text-white" : "text-white/70 group-hover:text-white"
                      }`}
                    >
                      {item.label}
                    </span>
                  )}
                  {isActive && !collapsed && (
                    <motion.div
                      layoutId="activeIndicatorSettings"
                      className="w-2 h-2 bg-cyan-400 rounded-full ml-auto"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Account Section */}
        <div>
          {!collapsed && (
            <p className="text-xs uppercase font-semibold text-white/40 mb-4 px-3">
              Account
            </p>
          )}
          <div className="flex flex-col gap-2">
            {profileItems.map((item, index) => {
              const isActive = pathname === item.path;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.50 + index * 0.08 }}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-300 group ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/20 border border-cyan-400/50 shadow-lg shadow-cyan-500/20"
                      : "hover:bg-white/10 hover:border border-white/5"
                  }`}
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon 
                    size={20} 
                    className={`transition-colors duration-300 ${isActive ? item.color : "text-white/60 group-hover:text-white"}`} 
                  />
                  {!collapsed && (
                    <span
                      className={`font-medium text-sm transition-colors ${
                        isActive ? "text-white" : "text-white/70 group-hover:text-white"
                      }`}
                    >
                      {item.label}
                    </span>
                  )}
                  {isActive && !collapsed && (
                    <motion.div
                      layoutId="activeIndicatorProfile"
                      className="w-2 h-2 bg-cyan-400 rounded-full ml-auto"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </nav>

      {/* User Profile & Logout */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="space-y-4 border-t border-white/10 pt-4"
      >
        {user && !collapsed && (
          <div className="glass-card p-4 rounded-xl border border-white/20">
            <div className="flex items-center gap-3 mb-3">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="w-10 h-10 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-full flex items-center justify-center border border-cyan-400/50"
              >
                <User size={20} className="text-cyan-400" />
              </motion.div>
              <div>
                <p className="text-white font-semibold text-sm">{user.username}</p>
                <p className="text-white/50 text-xs capitalize">{user.role}</p>
              </div>
            </div>
          </div>
        )}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-red-500/20 to-orange-500/20 hover:from-red-500/30 hover:to-orange-500/30 border border-red-400/50 rounded-xl text-red-400 font-semibold transition-all duration-300 text-sm"
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut size={18} />
          {!collapsed && "Logout"}
        </motion.button>
      </motion.div>
    </motion.div>
  );
}


