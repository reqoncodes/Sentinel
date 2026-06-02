"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../../../components/Sidebar";
import Topbar from "../../../components/Topbar";
import { motion } from "framer-motion";
import { useAuth } from "../../../contexts/AuthContext";
import { useSystem } from "../../../contexts/SystemContext";
import { Save, User } from "lucide-react";
import DashboardLayout from "../../../components/DashboardLayout";

export default function AdminProfilePage() {
  const { user } = useAuth();
  const { getUserProfile, updateUserProfile } = useSystem();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    userId: "",
    fullName: "",
    phoneNumber: "",
    university: "",
    program: "",
    email: "",
  });

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/");
      return;
    }

    const adminId = user.id;
    const existingProfile = getUserProfile(adminId);

    if (existingProfile) {
      setProfileData(existingProfile);
    } else {
      setProfileData(prev => ({
        ...prev,
        userId: adminId,
        fullName: "Administrator",
        email: "admin@sentinel.local",
      }));
    }
  }, [user, router, getUserProfile]);

  if (!user || user.role !== "admin") {
    return (
      <div className="bg-gradient-to-br from-[#0f172a] to-[#020617] min-h-screen flex items-center justify-center">
        <div className="text-white">Access Denied</div>
      </div>
    );
  }

  const handleSave = () => {
    updateUserProfile(profileData);
    setIsEditing(false);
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
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                My Profile
              </h1>
              <p className="text-white/60">Manage your administrator profile</p>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-8">
              {/* Profile Header Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-2xl"
              >
                <div className="flex items-center gap-6 mb-6">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="w-20 h-20 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-2xl flex items-center justify-center border border-cyan-400/50"
                  >
                    <User size={40} className="text-cyan-400" />
                  </motion.div>
                  <div>
                    <p className="text-white/60 text-sm">Administrator</p>
                    <h2 className="text-3xl font-bold text-white">{profileData.fullName}</h2>
                    <p className="text-white/50 text-sm mt-1">ID: {user.id}</p>
                  </div>
                </div>
              </motion.div>

              {/* Profile Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-white">Profile Information</h3>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsEditing(!isEditing)}
                    className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                      isEditing
                        ? "bg-gray-500/30 text-white border border-gray-400/30"
                        : "bg-cyan-500/30 text-cyan-400 border border-cyan-400/50"
                    }`}
                  >
                    {isEditing ? "Cancel" : "Edit"}
                  </motion.button>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Full Name</label>
                      <input
                        type="text"
                        value={profileData.fullName}
                        onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white focus:border-cyan-400 focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Email</label>
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white focus:border-cyan-400 focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Phone Number</label>
                      <input
                        type="tel"
                        value={profileData.phoneNumber}
                        onChange={(e) => setProfileData({ ...profileData, phoneNumber: e.target.value })}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white focus:border-cyan-400 focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">University</label>
                      <input
                        type="text"
                        value={profileData.university}
                        onChange={(e) => setProfileData({ ...profileData, university: e.target.value })}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white focus:border-cyan-400 focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-white/80 text-sm font-medium mb-2">Program/Course</label>
                      <input
                        type="text"
                        value={profileData.program}
                        onChange={(e) => setProfileData({ ...profileData, program: e.target.value })}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white focus:border-cyan-400 focus:outline-none transition-colors disabled:opacity-50"
                      />
                    </div>
                  </div>

                  {isEditing && (
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSave}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/50"
                    >
                      <Save size={20} />
                      Save Changes
                    </motion.button>
                  )}
                </div>
              </motion.div>

              {/* Account Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-2xl"
              >
                <h3 className="text-xl font-bold text-white mb-6">Account Information</h3>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <span className="text-white/70">Role</span>
                    <span className="text-white font-semibold capitalize">Administrator</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <span className="text-white/70">Account ID</span>
                    <span className="text-white font-mono text-sm">{user.id}</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <span className="text-white/70">Username</span>
                    <span className="text-white font-mono text-sm">{user.username}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
    </DashboardLayout>
  );
}
