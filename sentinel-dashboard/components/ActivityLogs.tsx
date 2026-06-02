"use client";

import { motion } from "framer-motion";
import { useSystem } from "../contexts/SystemContext";
import { Clock, AlertCircle, Info, AlertTriangle } from "lucide-react";

interface ActivityLogsProps {
  tenantId?: string;
  maxItems?: number;
}

const severityColors = {
  info: "text-blue-400",
  warning: "text-orange-400",
  critical: "text-red-400",
};

const severityBgColors = {
  info: "bg-blue-500/10 border-blue-400/30 hover:bg-blue-500/15",
  warning: "bg-orange-500/10 border-orange-400/30 hover:bg-orange-500/15",
  critical: "bg-red-500/10 border-red-400/30 hover:bg-red-500/15",
};

const getIcon = (severity: string) => {
  switch (severity) {
    case "critical":
      return <AlertCircle size={18} className={severityColors[severity as keyof typeof severityColors]} />;
    case "warning":
      return <AlertTriangle size={18} className={severityColors[severity as keyof typeof severityColors]} />;
    default:
      return <Info size={18} className={severityColors[severity as keyof typeof severityColors]} />;
  }
};

export default function ActivityLogs({ tenantId, maxItems = 20 }: ActivityLogsProps) {
  const { activityLogs, getTenantActivityLogs, tenants } = useSystem();
  
  const logs = tenantId 
    ? getTenantActivityLogs(tenantId).slice(0, maxItems)
    : activityLogs.slice(0, maxItems);

  const getTenantName = (id: string | undefined) => {
    if (!id) return "System";
    return tenants.find(t => t.id === id)?.name || "Unknown";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card glass-card-hover p-6 rounded-2xl border border-white/20 shadow-xl"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-xl font-bold">Activity Log</h2>
          <p className="text-white/60 text-sm">System events and user actions</p>
        </div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/40 flex items-center justify-center"
        >
          <Clock size={16} className="text-cyan-400" />
        </motion.div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
        {logs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white/60 text-center py-12 text-sm"
          >
            <Clock size={32} className="mx-auto mb-3 text-white/40" />
            <p>No activity recorded yet</p>
          </motion.div>
        ) : (
          logs.map((log, index) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`p-4 rounded-xl border transition-all duration-300 group cursor-pointer ${severityBgColors[log.severity as keyof typeof severityBgColors]}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2, delay: index * 0.1 }}
                    className="mt-0.5 flex-shrink-0"
                  >
                    {getIcon(log.severity)}
                  </motion.div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-bold uppercase tracking-wider ${severityColors[log.severity as keyof typeof severityColors]}`}>
                        {log.type.toUpperCase()}
                      </span>
                      {!tenantId && log.tenantId && (
                        <span className="text-white/60 text-xs font-medium px-2 py-0.5 bg-white/5 rounded-md">
                          {getTenantName(log.tenantId)}
                        </span>
                      )}
                    </div>
                    <p className="text-white/90 text-sm font-medium leading-snug">{log.event}</p>
                  </div>
                </div>
                <span className="text-white/50 text-xs whitespace-nowrap font-mono flex-shrink-0">
                  {log.timestamp.toLocaleTimeString([], { 
                    hour: "2-digit", 
                    minute: "2-digit"
                  })}
                </span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}
