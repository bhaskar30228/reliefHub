"use client";

import { useState, ReactNode } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import clsx from "clsx";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex w-full h-screen bg-gray-50 overflow-hidden">
      
      <DashboardSidebar
        isCollapsed={isSidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      <main
        className={clsx(
          "flex-1 overflow-y-auto h-full transition-all duration-300",
          isSidebarCollapsed ? "lg:ml-20" : "lg:ml-72"
        )}
      >
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
