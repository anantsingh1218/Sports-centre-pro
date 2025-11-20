import React, { useState } from "react";
import { Menu, X, Bell, LogOut } from "lucide-react";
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
  ClipboardCheck,
  DollarSign,
  Settings,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/registration", label: "Registration", icon: UserPlus },
  { path: "/students", label: "Students", icon: Users },
  { path: "/sports", label: "Sports", icon: Dumbbell },
  { path: "/attendance", label: "Attendance", icon: ClipboardCheck },
  { path: "/payments", label: "Payments", icon: DollarSign },
];

export default function MobileNavbar() {
  const [open, setOpen] = useState(false);
  const [location, navigate] = useLocation();
  const { logoutMutation } = useAuth();
  
  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        navigate("/auth");
        setOpen(false);
      }
    });
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-30 flex h-16 items-center justify-between border-b border-cyan-500/20 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 px-4 md:hidden shadow-lg shadow-cyan-500/5">
      <div className="flex items-center">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="text-cyan-400 focus:outline-none p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
            <span className="sr-only">Open navigation</span>
            <Menu className="h-6 w-6" />
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-r border-cyan-500/20 z-50">
            {/* Header */}
            <div className="flex h-20 items-center px-6 border-b border-cyan-500/20">
              <div className="logo-container">
                <h1 className="text-2xl font-bold">
                  <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(6,182,212,0.4)] animate-pulse">Genisys</span>
                  <span className="text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.3)]"> Sports </span>
                  <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(168,85,247,0.4)] animate-pulse">Club</span>
                </h1>
              </div>
            </div>
            
            {/* Navigation */}
            <nav className="flex-1 space-y-2 p-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.path;
                
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`flex items-center px-4 py-3.5 rounded-xl transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-400/40 shadow-lg shadow-cyan-500/10"
                        : "border border-transparent"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    <Icon 
                      className={`h-5 w-5 mr-4 ${
                        isActive 
                          ? 'text-cyan-400 drop-shadow-[0_0_6px_rgba(6,182,212,0.6)]' 
                          : 'text-slate-400'
                      }`}
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                    <span className={`font-medium ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent font-semibold'
                        : 'text-slate-300'
                    }`}>
                      {item.label}
                    </span>
                    
                    {/* Active indicator */}
                    {isActive && (
                      <div className="ml-auto w-1 h-6 bg-gradient-to-b from-cyan-400 via-blue-400 to-purple-400 rounded-full"></div>
                    )}
                  </Link>
                );
              })}
              
              {/* Divider */}
              <div className="my-6 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
              
              {/* Logout button */}
              <button
                onClick={handleLogout}
                className="flex items-center w-full px-4 py-3.5 rounded-xl border border-red-400/30 bg-red-500/10"
              >
                <LogOut className="h-5 w-5 mr-4 text-red-400 drop-shadow-[0_0_6px_rgba(248,113,113,0.5)]" strokeWidth={2} />
                <span className="font-medium text-red-300">Logout</span>
              </button>
            </nav>
          </SheetContent>
        </Sheet>
        
        {/* Mobile Logo */}
        <h1 className="ml-3 text-xl font-bold">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_6px_rgba(6,182,212,0.4)]">Genisys</span>
          <span className="text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.3)]"> Sports </span>
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_6px_rgba(168,85,247,0.4)]">Club</span>
        </h1>
      </div>
      
      {/* Right side */}
      <div className="flex items-center space-x-3">
        <button
          type="button"
          className="text-cyan-400 p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30"
        >
          <span className="sr-only">View notifications</span>
          <Bell className="h-5 w-5" />
        </button>
        <Avatar className="h-9 w-9 border-2 border-cyan-400/30 shadow-lg shadow-cyan-500/20">
          <AvatarImage src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80" alt="User avatar" />
          <AvatarFallback className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white font-semibold">AD</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}