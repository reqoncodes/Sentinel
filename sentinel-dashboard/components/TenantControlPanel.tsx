"use client";

import { motion } from "framer-motion";
import { Power, AlertTriangle, Zap } from "lucide-react";
import { useSystem } from "../contexts/SystemContext";
import { useEffect, useState } from "react";

interface TenantControlPanelProps {
  tenantId: string;
}

export default function TenantControlPanel({ tenantId }: TenantControlPanelProps) {
  const { tenants, updateTenant, settings } = useSystem();
  const tenant = tenants.find(t => t.id === tenantId);
  const [isAnimating, setIsAnimating] = useState(false);

  if (!tenant) {
    return null;
  }

  const handleToggleRelay = () => {
    setIsAnimating(true);
    updateTenant(tenant.id, { relay: !tenant.relay });
    setTimeout(() => setIsAnimating(false), 600);
  };

  const isPowerAtThreshold = tenant.power > settings.maxPowerThreshold * 0.8;
  const isOverload = tenant.status === "OVERLOAD";

  return (
    <div className="space-y-6">
      {/* Relay Control Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-2xl"
      >
        <div className="text-center mb-8">
          <h2 className="text-white text-2xl font-bold mb-2">Power Control</h2>
          <p className="text-white/60">Manage your relay and system status</p>
        </div>

        {/* Status Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Current Status */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6 text-center"
          >
            <p className="text-white/70 text-sm font-medium mb-3">Current Status</p>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 ${
                tenant.relay
                  ? "bg-green-400/20 border border-green-400/50 text-green-400"
                  : "bg-red-400/20 border border-red-400/50 text-red-400"
              }`}
            >
              <Power size={24} />
            </motion.div>
            <p className={`text-xl font-bold ${tenant.relay ? "text-green-400" : "text-red-400"}`}>
              {tenant.relay ? "ARMED" : "DISARMED"}
            </p>
          </motion.div>

          {/* Current Power */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className={`border rounded-xl p-6 text-center backdrop-blur-sm ${
              isPowerAtThreshold
                ? "bg-yellow-500/10 border-yellow-400/30"
                : "bg-white/5 border-white/10"
            }`}
          >
            <p className="text-white/70 text-sm font-medium mb-3">Current Power</p>
            <p className={`text-3xl font-bold font-mono ${
              isPowerAtThreshold ? "text-yellow-400" : "text-white"
            }`}>
              {tenant.power}
            </p>
            <p className="text-white/60 text-sm mt-2">W</p>
            <p className="text-white/50 text-xs mt-2">Threshold: {settings.maxPowerThreshold}W</p>
          </motion.div>

          {/* System Health */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className={`border rounded-xl p-6 text-center backdrop-blur-sm ${
              isOverload
                ? "bg-red-500/10 border-red-400/30"
                : "bg-white/5 border-white/10"
            }`}
          >
            <p className="text-white/70 text-sm font-medium mb-3">System Health</p>
            <motion.div
              animate={{ scale: isOverload ? [1, 1.15, 1] : [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className={`text-2xl mb-2 ${isOverload ? "text-red-400" : "text-green-400"}`}
            >
              {isOverload ? "⚠️" : "✓"}
            </motion.div>
            <p className={`text-lg font-bold ${isOverload ? "text-red-400" : "text-green-400"}`}>
              {isOverload ? "OVERLOAD" : "SAFE"}
            </p>
          </motion.div>
        </div>

        {/* Relay Toggle Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <motion.button
            whileHover={!isAnimating ? { scale: 1.05 } : {}}
            whileTap={!isAnimating ? { scale: 0.95 } : {}}
            onClick={handleToggleRelay}
            disabled={isAnimating}
            className={`w-full py-6 px-8 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg ${
              tenant.relay
                ? "bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 shadow-red-500/20 text-white"
                : "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-green-500/20 text-white"
            } ${isAnimating ? "opacity-70 cursor-not-allowed" : ""}`}
          >
            <motion.div
              animate={isAnimating ? { rotate: 360 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-block mr-2"
            >
              <Power size={24} />
            </motion.div>
            {tenant.relay ? "Turn Power OFF" : "Turn Power ON"}
          </motion.button>
        </motion.div>

        {/* Warning Messages */}
        {isOverload && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/20 border border-red-400/50 rounded-xl p-4 flex items-start gap-3"
          >
            <AlertTriangle className="text-red-400 flex-shrink-0 mt-1" size={20} />
            <div>
              <p className="text-red-400 font-semibold">Overload Detected</p>
              <p className="text-red-300 text-sm mt-1">
                {settings.autoShutdown ? "Auto-shutdown is enabled and the relay has been automatically disarmed." : "Please reduce power consumption or the relay may trip."}
              </p>
            </div>
          </motion.div>
        )}

        {isPowerAtThreshold && !isOverload && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-yellow-500/20 border border-yellow-400/50 rounded-xl p-4 flex items-start gap-3"
          >
            <AlertTriangle className="text-yellow-400 flex-shrink-0 mt-1" size={20} />
            <div>
              <p className="text-yellow-400 font-semibold">High Power Consumption</p>
              <p className="text-yellow-300 text-sm mt-1">
                Current power usage is approaching the threshold. Monitor consumption to prevent overload.
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Protection Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl"
      >
        <h3 className="text-white text-lg font-bold mb-4">System Protection Settings</h3>
        
        <div className="space-y-4">
          {/* Auto-Shutdown Status */}
          <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
            <div>
              <p className="text-white font-medium">Auto-Shutdown Protection</p>
              <p className="text-white/60 text-sm mt-1">Automatically disarms relay on overload</p>
            </div>
            <motion.div
              animate={{ scale: settings.autoShutdown ? [1, 1.1, 1] : 1 }}
              transition={{ repeat: Infinity, duration: 2 }}
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                settings.autoShutdown
                  ? "bg-green-500/20 border border-green-400/50 text-green-400"
                  : "bg-white/10 border border-white/20 text-white/70"
              }`}
            >
              {settings.autoShutdown ? "ACTIVE" : "INACTIVE"}
            </motion.div>
          </div>

          {/* Overload Threshold */}
          <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
            <div>
              <p className="text-white font-medium">Overload Threshold</p>
              <p className="text-white/60 text-sm mt-1">Maximum power before protection triggers</p>
            </div>
            <div className="text-right">
              <p className="text-cyan-400 text-lg font-bold font-mono">{settings.maxPowerThreshold}</p>
              <p className="text-white/60 text-xs mt-1">Watts</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
