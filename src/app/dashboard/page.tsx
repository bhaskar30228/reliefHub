"use client";

import { useEffect, useState, ReactNode } from "react";
import { mockData } from "../../lib/data";
import {
  Heart,
  Truck,
  Shield,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import clsx from "clsx";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend: string;
  trendDirection: "up" | "down";
}

const Header = () => (
  <header className="mb-10">
    <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
      Welcome back, Admin 👋
    </h1>
    <p className="text-gray-500 mt-2 text-lg">
      Here’s the latest update on relief and emergency activity.
    </p>
  </header>
);

const StatCard = ({
  title,
  value,
  icon,
  trend,
  trendDirection,
}: StatCardProps) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-4xl font-bold text-gray-900 mt-2">{value}</p>
          <div
            className={clsx(
              "flex items-center gap-1 text-sm mt-2 font-medium",
              trendDirection === "up" ? "text-green-600" : "text-red-600"
            )}
          >
            <ArrowUpRight size={16} />
            {trend}
          </div>
        </div>
        <div
          className="p-3 rounded-xl bg-gray-100 shadow-inner flex items-center justify-center"
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

const RequestsChart = () => (
  <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
    <h3 className="text-xl font-semibold text-gray-800">
      Weekly Requests Overview
    </h3>
    <div className="mt-6 h-60 flex items-end gap-5">
      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
        <div key={day} className="flex flex-col items-center">
          <div className="w-10 h-48 bg-gray-100 rounded-xl overflow-hidden group relative">
            <div
              className="absolute bottom-0 w-full bg-blue-500 rounded-xl group-hover:bg-blue-600 transition-all duration-500"
              style={{ height: `${25 + Math.random() * 60}%` }}
            />
          </div>
          <p className="text-xs mt-2 text-gray-600">{day}</p>
        </div>
      ))}
    </div>
  </div>
);

const RecentRequestsTable = () => {
  const getStatusChip = (status: string) => {
    switch (status) {
      case "Resolved":
        return "bg-green-100 text-green-700";
      case "In Progress":
        return "bg-yellow-100 text-yellow-700";
      case "Pending":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
      <h3 className="text-xl font-semibold text-gray-800">
        Recent Help Requests
      </h3>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-3 text-sm font-semibold text-gray-600">Details</th>
              <th className="p-3 text-sm font-semibold text-gray-600">Type</th>
              <th className="p-3 text-sm font-semibold text-gray-600">Location</th>
              <th className="p-3 text-sm font-semibold text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockData.helpRequests.slice(0, 5).map((req) => (
              <tr
                key={req.id}
                className="border-b last:border-none hover:bg-gray-50 transition"
              >
                <td className="p-3 text-sm text-gray-800">
                  {req.description}
                </td>
                <td className="p-3 text-sm text-gray-600">{req.type}</td>
                <td className="p-3 text-sm text-gray-600">{req.location}</td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusChip(
                      req.status||"pending"
                    )}`}
                  >
                    {req.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalRequests: 0,
    activeResources: 0,
    resolvedCases: 0,
    responseTime: "2.4h",
  });

  useEffect(() => {
    const resolved = mockData.helpRequests.filter(
      (req) => req.status === "Resolved"
    ).length;

    setStats({
      totalRequests: mockData.helpRequests.length,
      activeResources: mockData.resources.length,
      resolvedCases: resolved,
      responseTime: "2.4h",
    });
  }, []);

  return (
    <div className="space-y-10">
      <Header />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        <StatCard
          title="Total Requests"
          value={stats.totalRequests}
          icon={<Heart className="w-6 h-6 text-red-500" />}
          trend="+12% this week"
          trendDirection="up"
        />
        <StatCard
          title="Active Resources"
          value={stats.activeResources}
          icon={<Truck className="w-6 h-6 text-green-600" />}
          trend="+5 new units"
          trendDirection="up"
        />
        <StatCard
          title="Resolved Cases"
          value={stats.resolvedCases}
          icon={<Shield className="w-6 h-6 text-blue-500" />}
          trend="+8% from last week"
          trendDirection="up"
        />
        <StatCard
          title="Avg. Response Time"
          value={stats.responseTime}
          icon={<Clock className="w-6 h-6 text-purple-600" />}
          trend="-15 mins"
          trendDirection="down"
        />
      </div>

      {/* Main */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        <div className="xl:col-span-2">
          <RequestsChart />
        </div>
        <div>
          <RecentRequestsTable />
        </div>
      </div>
    </div>
  );
}
