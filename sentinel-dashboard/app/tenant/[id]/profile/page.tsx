"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import TenantSidebar from "../../../../components/TenantSidebar";
import TenantHeader from "../../../../components/TenantHeader";
import { motion } from "framer-motion";
import { useAuth, TenantAccount } from "../../../../contexts/AuthContext";
import { useSystem } from "../../../../contexts/SystemContext";
import { Save, User } from "lucide-react";
import DashboardLayout from "../../../../components/DashboardLayout";

export default function TenantProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { user, getTenantAccount } = useAuth();
  const { getUserProfile, updateUserProfile, tenants } = useSystem();
  const [isEditing, setIsEditing] = useState(false);
  const [tenant, setTenant] = useState<TenantAccount | null>(null);
  const [profileData, setProfileData] = useState({
    userId: "",
    fullName: "",
    phoneNumber: "",
    university: "",
    program: "",
    email: "",
  });

  useEffect(() => {
    if (!user) {
      router.push("/");
      return;
    }

    // Check authorization
    if (user.role !== "admin" && user.username !== params.id) {
      router.push(`/tenant/${user.username}/profile`);
      return;
    }

    // Get tenant account data
    const tenantData = tenants.find(t => t.username === params.id);
    if (tenantData) {
      // Find the account info from auth context
      const account = getTenantAccount(tenantData.id);
      if (account) {
        setTenant(account);
        
        const existingProfile = getUserProfile(tenantData.id);
        if (existingProfile) {
          setProfileData(existingProfile);
        } else {
          setProfileData({
            userId: tenantData.id,
            fullName: account.fullName,
            phoneNumber: account.phoneNumber,
            university: account.university,
            program: account.program,
            email: account.email,
          });
        }
      }
    }
  }, [user, params.id, router, getTenantAccount, getUserProfile, tenants]);

  if (!user) {
    return (
      <div className="bg-gradient-to-br from-[#0f172a] to-[#020617] min-h-screen flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (!tenant) {
    return (
      <div className="bg-gradient-to-br from-[#0f172a] to-[#020617] min-h-screen flex items-center justify-center">
        <div className="text-white">Tenant not found</div>
      </div>
    );
  }

  const handleSave = () => {
    updateUserProfile(profileData);
    setIsEditing(false);
  };

  return (
    <DashboardLayout
      variant="tenant"
      renderSidebar={({ collapsed, mobileOpen, closeMobile }) => (
        <TenantSidebar
          tenantId={tenant.username}
          collapsed={collapsed}
          mobileOpen={mobileOpen}
          closeMobile={closeMobile}
        />
      )}
      renderTopbar={({ onMenuClick }) => (
        <TenantHeader tenantName={tenant.fullName} isConnected={true} onMenuClick={onMenuClick} />
      )}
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
              <p className="text-white/60">View and manage your profile information</p>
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
                    <p className="text-white/60 text-sm">Tenant Account</p>
                    <h2 className="text-3xl font-bold text-white">{profileData.fullName}</h2>
                    <p className="text-white/50 text-sm mt-1">ID: {tenant.id}</p>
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
                    <span className="text-white/70">Account Status</span>
                    <span className={`font-semibold ${
                      tenant.status === "Active" ? "text-green-400" : "text-red-400"
                    }`}>
                      {tenant.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <span className="text-white/70">Tenant ID</span>
                    <span className="text-white font-mono text-sm">{tenant.id}</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <span className="text-white/70">Username</span>
                    <span className="text-white font-mono text-sm">{tenant.username}</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <span className="text-white/70">Role</span>
                    <span className="text-white font-semibold capitalize">Tenant</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
    </DashboardLayout>
  );
}
