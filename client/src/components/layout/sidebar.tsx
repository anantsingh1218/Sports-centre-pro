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
    <div className="fixed h-full md:static md:flex md:w-64 md:flex-col">
      <div className="flex flex-col flex-grow pt-5 overflow-y-auto bg-sidebar-background w-64 h-full">
        <div className="flex items-center flex-shrink-0 px-4">
          <h1 className="text-xl font-bold text-white">Sports Centre</h1>
        </div>
        <div className="flex flex-col flex-grow px-4 mt-5">
          <nav className="flex-1 space-y-1">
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
    </div>
  );
}
