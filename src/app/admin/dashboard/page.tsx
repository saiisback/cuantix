"use client";

import Link from "next/link";
import { FaUsers, FaClipboardList, FaChartLine } from "react-icons/fa";

export default function AdminDashboard() {
  // Example stats, you can fetch these from API later
  const stats = [
    { title: "Total Tests", value: 12, icon: <FaClipboardList size={28} />, color: "bg-blue-500" },
    { title: "Total Users", value: 53, icon: <FaUsers size={28} />, color: "bg-green-500" },
    { title: "Active Sessions", value: 7, icon: <FaChartLine size={28} />, color: "bg-purple-500" },
  ];

  const sections = [
    { title: "Manage Tests", href: "/admin/tests", icon: <FaClipboardList size={24} />, color: "bg-blue-500 hover:bg-blue-600" },
    { title: "Manage Users", href: "/admin/users", icon: <FaUsers size={24} />, color: "bg-green-500 hover:bg-green-600" },
  ];

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Admin Dashboard</h1>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className={`flex items-center p-6 rounded-xl shadow-lg text-white ${stat.color} transition-transform transform hover:scale-105`}
          >
            <div className="mr-4">{stat.icon}</div>
            <div>
              <h2 className="text-2xl font-semibold">{stat.value}</h2>
              <p className="text-sm opacity-80">{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Action sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section) => (
          <Link
            key={section.title}
            href={section.href}
            className={`flex items-center p-6 rounded-xl shadow-md text-white ${section.color} transition-transform transform hover:scale-105`}
          >
            <div className="mr-4">{section.icon}</div>
            <h2 className="text-xl font-semibold">{section.title}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
