import React, { useState } from "react";
import { Menu, X, Bell } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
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

export default function MobileNavbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  return (
    <div className="fixed top-0 left-0 right-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 md:hidden">
      <div className="flex items-center">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="text-slate-500 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
            <span className="sr-only">Open navigation</span>
            <Menu className="h-6 w-6" />
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0 bg-sidebar-background z-50">
            <div className="flex h-16 items-center px-4 border-b border-sidebar-border">
              <div className="logo-container">
                <h1 className="text-xl font-bold">
                  <span className="text-purple-300">Genisys</span>
                  <span className="text-white"> Sports </span>
                  <span className="text-purple-300">Club</span>
                </h1>
              </div>
            </div>
            <nav className="flex-1 space-y-1 p-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`sidebar-link ${
                    location === item.path
                      ? "sidebar-link-active"
                      : "sidebar-link-inactive"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.icon}
                  {item.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
        <h1 className="ml-3 text-xl font-bold text-primary-900">
          <span className="text-purple-600">Genisys</span>
          <span> Sports </span>
          <span className="text-purple-600">Club</span>
        </h1>
      </div>
      <div className="flex items-center space-x-2">
        <button
          type="button"
          className="text-slate-500 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        >
          <span className="sr-only">View notifications</span>
          <Bell className="h-6 w-6" />
        </button>
        <Avatar>
          <AvatarImage src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80" alt="User avatar" />
          <AvatarFallback>AD</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
