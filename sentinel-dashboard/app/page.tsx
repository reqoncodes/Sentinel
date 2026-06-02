"use client";

import { useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const { login } = useAuth();

  const handleLogin = () => {
    setError("");
    const success = login(username, password);

    if (success) {
      if (username === "admin") {
        router.push("/admin");
      } else {
        router.push(`/tenant/${username}`);
      }
    } else {
      setError("Invalid credentials");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div className="min-h-dvh flex items-center justify-center bg-gradient-to-br from-[#0f172a] to-[#020617] relative overflow-hidden px-4 py-10">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/10 to-blue-900/10" />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/10 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-sm border border-white/20 relative"
      >
        <div className="absolute -top-1 -left-1 w-20 h-20 bg-cyan-400/20 rounded-full blur-xl" />
        <div className="absolute -bottom-1 -right-1 w-16 h-16 bg-blue-400/20 rounded-full blur-xl" />
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-white text-3xl mb-8 text-center font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          SENTINEL Login
        </motion.h2>

        <motion.input
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          placeholder="Username"
          className="w-full mb-4 p-3 rounded-xl bg-black/30 text-white border border-white/20 focus:border-cyan-400 focus:outline-none transition-colors"
          onChange={(e: ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
          onKeyDown={handleKeyDown}
          value={username}
        />
        <motion.input
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          placeholder="Password"
          type="password"
          className="w-full mb-6 p-3 rounded-xl bg-black/30 text-white border border-white/20 focus:border-cyan-400 focus:outline-none transition-colors"
          onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
          onKeyDown={handleKeyDown}
          value={password}
        />

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 bg-red-500/20 border border-red-400/50 rounded-xl text-red-400 text-sm text-center"
          >
            {error}
          </motion.div>
        )}

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 transition-all p-3 rounded-xl text-white font-bold shadow-lg shadow-cyan-500/25"
        >
          Login
        </motion.button>
      </motion.div>
    </div>
  );
}