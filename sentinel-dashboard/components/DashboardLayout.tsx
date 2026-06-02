"use client";

import { ReactNode, useMemo, useState } from "react";

type SidebarVariant = "admin" | "tenant";

interface DashboardLayoutProps {
  variant: SidebarVariant;
  renderSidebar: (args: {
    collapsed: boolean;
    mobileOpen: boolean;
    closeMobile: () => void;
  }) => ReactNode;
  renderTopbar: (args: { onMenuClick: () => void }) => ReactNode;
  children: ReactNode;
}

export default function DashboardLayout({
  renderSidebar,
  renderTopbar,
  children,
}: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const onMenuClick = () => {
    // On desktop we toggle collapse; on mobile we open the drawer.
    if (typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches) {
      setCollapsed((v) => !v);
    } else {
      setMobileOpen(true);
    }
  };

  const sidebarWidth = useMemo(() => (collapsed ? 80 : 288), [collapsed]); // px: 20rem vs 5rem

  return (
    <div className="min-h-dvh bg-gradient-to-br from-[#0a0e27] to-[#0f172a]">
      {/* Mobile overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      )}

      <div className="md:grid md:grid-cols-[auto_1fr]">
        <div
          className={[
            "fixed inset-y-0 left-0 z-50 md:sticky md:top-0 md:z-auto",
            "transition-transform duration-200 ease-out md:translate-x-0",
            mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
          ].join(" ")}
          style={{ width: sidebarWidth }}
        >
          {renderSidebar({
            collapsed,
            mobileOpen,
            closeMobile: () => setMobileOpen(false),
          })}
        </div>

        <div className="min-w-0">
          {renderTopbar({ onMenuClick })}
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}

