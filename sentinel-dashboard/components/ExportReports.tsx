"use client";

import { motion } from "framer-motion";
import { useSystem } from "../contexts/SystemContext";
import { Download } from "lucide-react";
import { useState } from "react";

export default function ExportReports() {
  const { tenants, activityLogs, settings } = useSystem();
  const [isExporting, setIsExporting] = useState(false);

  const exportCSV = () => {
    setIsExporting(true);
    try {
      // Prepare CSV data
      let csv = "Tenant Name,Power (W),kWh,Bill (₱),Status,Relay\n";
      
      tenants.forEach(tenant => {
        csv += `"${tenant.name}",${tenant.power},${tenant.kwh.toFixed(1)},${tenant.bill},${tenant.status},${tenant.relay ? "ON" : "OFF"}\n`;
      });

      // Create blob and download
      const blob = new Blob([csv], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `sentinel-report-${new Date().toISOString().split("T")[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    } finally {
      setIsExporting(false);
    }
  };

  const exportPDF = () => {
    setIsExporting(true);
    try {
      // Simple PDF generation (you can replace with a library like jsPDF)
      let pdfContent = "SENTINEL - Energy Monitoring Report\n";
      pdfContent += `Generated: ${new Date().toLocaleString()}\n\n`;
      
      pdfContent += "=== TENANT CONSUMPTION SUMMARY ===\n\n";
      tenants.forEach(tenant => {
        const bill = tenant.kwh * settings.electricityRate;
        pdfContent += `${tenant.name}\n`;
        pdfContent += `  Power: ${tenant.power} W\n`;
        pdfContent += `  Consumption: ${tenant.kwh.toFixed(1)} kWh\n`;
        pdfContent += `  Bill: ₱${bill.toFixed(2)}\n`;
        pdfContent += `  Status: ${tenant.status}\n\n`;
      });

      pdfContent += "=== SYSTEM SETTINGS ===\n";
      pdfContent += `Max Power Threshold: ${settings.maxPowerThreshold} W\n`;
      pdfContent += `Electricity Rate: ₱${settings.electricityRate}/kWh\n`;
      pdfContent += `Auto Shutdown: ${settings.autoShutdown ? "Enabled" : "Disabled"}\n\n`;

      pdfContent += "=== ACTIVITY LOG (Last 10) ===\n";
      activityLogs.slice(0, 10).forEach(log => {
        pdfContent += `[${log.timestamp.toLocaleTimeString()}] ${log.event} (${log.severity})\n`;
      });

      const blob = new Blob([pdfContent], { type: "text/plain" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `sentinel-report-${new Date().toISOString().split("T")[0]}.txt`;
      a.click();
      window.URL.revokeObjectURL(url);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card glass-card-hover p-6 rounded-2xl border border-white/20 shadow-xl"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-xl font-bold">Export Reports</h2>
          <p className="text-white/60 text-sm">Download consumption and activity reports</p>
        </div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400/20 to-purple-500/20 border border-violet-400/40 flex items-center justify-center"
        >
          <Download size={18} className="text-violet-400" />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.button
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.95 }}
          onClick={exportCSV}
          disabled={isExporting}
          className="relative flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-cyan-500/30 to-blue-600/30 hover:from-cyan-500/40 hover:to-blue-600/40 disabled:opacity-50 border border-cyan-400/50 rounded-xl text-cyan-300 font-bold transition-all duration-300 group overflow-hidden"
        >
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-tl from-cyan-500/30 to-blue-600/20 rounded-full blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"
          />
          <Download size={20} />
          <span className="relative">Export as CSV</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.95 }}
          onClick={exportPDF}
          disabled={isExporting}
          className="relative flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-emerald-500/30 to-green-600/30 hover:from-emerald-500/40 hover:to-green-600/40 disabled:opacity-50 border border-emerald-400/50 rounded-xl text-emerald-300 font-bold transition-all duration-300 group overflow-hidden"
        >
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-tl from-emerald-500/30 to-green-600/20 rounded-full blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"
          />
          <Download size={20} />
          <span className="relative">Export as Report</span>
        </motion.button>
      </div>

      {isExporting && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-cyan-500/20 border border-cyan-400/30 rounded-lg text-cyan-300 text-sm flex items-center gap-2"
        >
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full" />
          Exporting report...
        </motion.div>
      )}

      <p className="text-white/60 text-xs mt-4 font-mono">
        {isExporting ? "Please wait..." : "Includes consumption data, billing information, and activity logs"}
      </p>
    </motion.div>
  );
}
