"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import clsx from "clsx";

interface SidebarProps {
  isCollapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
];

export default function DashboardSidebar({
  isCollapsed,
  setCollapsed,
}: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleNavigate = (href: string) => {
    router.push(href);
    setIsMobileOpen(false);
  };

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "GET" });
    router.push("/login");
  };

  return (
    <>
      {/* MOBILE MENU BUTTON */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white/90 backdrop-blur-md text-gray-800 rounded-full shadow-lg border border-gray-200"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X /> : <Menu />}
      </button>

      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-30"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={clsx(
          "fixed lg:relative inset-y-0 left-0 z-40",
          "flex flex-col h-screen shadow-xl",
          "bg-gray-900/80 backdrop-blur-xl border-r border-gray-800",
          "transition-all duration-300 ease-in-out",
          isCollapsed ? "w-20" : "w-72",
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* LOGO */}
        <div className="flex items-center h-20 px-6 border-b border-gray-800 gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-xl">⚡</span>
          </div>

          {!isCollapsed && (
            <div className="transition-opacity duration-300">
              <h1 className="font-bold text-lg text-white">Relief Finder</h1>
              <p className="text-gray-400 text-xs">Admin Panel</p>
            </div>
          )}
        </div>

        {/* MENU */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <div key={item.label}>
                <button
                  onClick={() => handleNavigate(item.href)}
                  className={clsx(
                    "w-full flex items-center gap-4 px-4 py-3 rounded-xl text-left transition-all duration-200",
                    "text-gray-300 hover:bg-gray-800 hover:text-white",
                    isActive &&
                      "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {!isCollapsed && (
                    <span className="font-medium">{item.label}</span>
                  )}
                </button>
              </div>
            );
          })}
        </nav>

        {/* FOOTER */}
        <div className="p-4 border-t border-gray-800">

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className={clsx(
              "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200",
              "text-gray-300 hover:bg-red-900/40 hover:text-red-300",
              isCollapsed && "justify-center"
            )}
          >
            <LogOut className="w-5 h-5" />
            {!isCollapsed && <span>Logout</span>}
          </button>

          {/* COLLAPSE BUTTON */}
          <button
            onClick={() => setCollapsed(!isCollapsed)}
            className="hidden lg:flex items-center justify-center w-full mt-3 p-2 rounded-lg bg-gray-800/50 text-gray-300 hover:bg-gray-700 transition"
          >
            {isCollapsed ? <ChevronRight /> : <ChevronLeft />}
          </button>
        </div>
      </aside>
    </>
  );
}
