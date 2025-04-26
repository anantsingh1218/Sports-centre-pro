import React from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  UserPlus,
  Users,
  Dumbbell,
  Calendar,
  DollarSign,
  Settings,
} from "lucide-react";

const navItems = [
  { path: "/", label: "Dashboard", icon: <LayoutDashboard className="sidebar-icon" /> },
  { path: "/registration", label: "Registration", icon: <UserPlus className="sidebar-icon" /> },
  { path: "/students", label: "Students", icon: <Users className="sidebar-icon" /> },
  { path: "/sports", label: "Sports", icon: <Dumbbell className="sidebar-icon" /> },
  { path: "/schedule", label: "Schedule", icon: <Calendar className="sidebar-icon" /> },
  { path: "/payments", label: "Payments", icon: <DollarSign className="sidebar-icon" /> },
  { path: "/settings", label: "Settings", icon: <Settings className="sidebar-icon" /> },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 bg-sidebar-background h-screen fixed left-0 top-0 z-20 sidebar hidden md:block">
      <div className="flex flex-col h-full">
        <div className="flex items-center px-4 h-16">
          <div className="logo-container">
            <h1 className="text-xl font-bold">
              <span className="text-purple-300">Genisys</span>
              <span className="text-white"> Sports </span>
              <span className="text-purple-300">Club</span>
            </h1>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`sidebar-link ${
                  location === item.path
                    ? "sidebar-link-active"
                    : "sidebar-link-inactive"
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}
