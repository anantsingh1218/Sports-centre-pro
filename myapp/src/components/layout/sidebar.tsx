import React, { useContext } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  UserPlus,
  Users,
  Dumbbell,
  ClipboardCheck,
  DollarSign,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { SidebarContext } from "./main-layout";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/registration", label: "Registration", icon: UserPlus },
  { path: "/students", label: "Students", icon: Users },
  { path: "/sports", label: "Sports", icon: Dumbbell },
  { path: "/attendance", label: "Attendance", icon: ClipboardCheck },
  { path: "/payments", label: "Payments", icon: DollarSign },
];

export default function Sidebar() {
  const [location, navigate] = useLocation();
  const { collapsed, setCollapsed } = useContext(SidebarContext);
  const { logoutMutation } = useAuth();

  const toggleCollapse = () => {
    setCollapsed(!collapsed);
  };
  
  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        navigate("/auth");
      }
    });
  };

  return (
    <aside 
      className={`bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 h-screen fixed left-0 top-0 z-20 sidebar hidden md:block transition-all duration-300 ease-in-out border-r border-cyan-500/20 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex flex-col h-full">
        {/* Logo Section */}
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'px-6'} h-20 border-b border-cyan-500/20`}>
          {!collapsed ? (
            <div className="logo-container">
              <h1 className="text-2xl font-bold">
                <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(6,182,212,0.4)] animate-pulse">Genisys</span>
                <span className="text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.3)]"> Sports </span>
                <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(168,85,247,0.4)] animate-pulse">Club</span>
              </h1>
            </div>
          ) : (
            <div className="logo-container">
              <h1 className="text-2xl font-bold bg-gradient-to-br from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(6,182,212,0.6)] animate-pulse">
                GSC
              </h1>
            </div>
          )}
        </div>
        
        {/* Toggle Button */}
        <button 
          onClick={toggleCollapse}
          className="absolute top-6 -right-3 bg-gradient-to-br from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white p-2 rounded-full shadow-lg shadow-cyan-500/40 hover:shadow-cyan-400/60 transition-all duration-300 transform hover:scale-110 hover:rotate-180 border-2 border-cyan-300/20 z-30"
        >
          {collapsed ? 
            <ChevronRight className="h-4 w-4" /> : 
            <ChevronLeft className="h-4 w-4" />
          }
        </button>
        
        {/* Navigation */}
        <div className={`flex-1 overflow-y-auto ${collapsed ? 'px-2' : 'px-4'} py-6`}>
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.path;
              
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`relative flex items-center ${
                    collapsed ? 'justify-center px-3' : 'px-4'
                  } py-3.5 rounded-xl transition-all duration-300 group overflow-hidden ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-400/40 shadow-lg shadow-cyan-500/10"
                      : "hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-purple-500/10 border border-transparent hover:border-cyan-400/20"
                  }`}
                  title={collapsed ? item.label : ''}
                >
                  {/* Crystal shimmer effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  
                  {/* Icon with glow */}
                  <div className={`${collapsed ? 'mr-0' : 'mr-4'} transition-all duration-300 transform group-hover:scale-125 group-hover:rotate-12 relative z-10`}>
                    <Icon 
                      className={`h-5 w-5 transition-all duration-300 ${
                        isActive 
                          ? 'text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]' 
                          : 'text-slate-400 group-hover:text-cyan-300 group-hover:drop-shadow-[0_0_10px_rgba(6,182,212,0.7)]'
                      }`}
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                  </div>
                  
                  {/* Text with crystal shine */}
                  {!collapsed && (
                    <span className={`relative z-10 font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent drop-shadow-[0_0_6px_rgba(6,182,212,0.4)] font-semibold tracking-wide'
                        : 'text-slate-300 group-hover:bg-gradient-to-r group-hover:from-cyan-200 group-hover:via-white group-hover:to-purple-200 group-hover:bg-clip-text group-hover:text-transparent group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.7)] group-hover:font-semibold'
                    }`}>
                      {item.label}
                    </span>
                  )}
                  
                  {/* Active indicator bar */}
                  {isActive && (
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-cyan-400 via-blue-400 to-purple-400 rounded-l-full shadow-lg shadow-cyan-400/50"></div>
                  )}
                </Link>
              );
            })}
            
            {/* Divider */}
            <div className="my-6 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
            
            {/* Logout button */}
            <button
              onClick={handleLogout}
              className={`relative flex items-center w-full ${
                collapsed ? 'justify-center px-3' : 'px-4'
              } py-3.5 rounded-xl transition-all duration-300 group overflow-hidden hover:bg-gradient-to-r hover:from-red-500/20 hover:to-pink-500/20 border border-transparent hover:border-red-400/30 hover:shadow-lg hover:shadow-red-500/10`}
              title={collapsed ? 'Logout' : ''}
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              {/* Icon */}
              <div className={`${collapsed ? 'mr-0' : 'mr-4'} transition-all duration-300 transform group-hover:scale-125 group-hover:-rotate-12 relative z-10`}>
                <LogOut className="h-5 w-5 text-red-400 group-hover:text-red-300 group-hover:drop-shadow-[0_0_10px_rgba(248,113,113,0.8)] transition-all duration-300" strokeWidth={2} />
              </div>
              
              {/* Text */}
              {!collapsed && (
                <span className="relative z-10 font-medium text-red-300 group-hover:bg-gradient-to-r group-hover:from-red-200 group-hover:via-pink-200 group-hover:to-red-200 group-hover:bg-clip-text group-hover:text-transparent group-hover:drop-shadow-[0_0_10px_rgba(248,113,113,0.7)] group-hover:font-semibold transition-all duration-300">
                  Logout
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </aside>
  );
}