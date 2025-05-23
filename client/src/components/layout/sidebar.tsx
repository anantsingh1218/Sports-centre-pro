import React, { useContext } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  UserPlus,
  Users,
  Dumbbell,
  ClipboardCheck,
  DollarSign,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { SidebarContext } from "./main-layout";

const navItems = [
  { path: "/", label: "Dashboard", icon: <LayoutDashboard className="sidebar-icon" /> },
  { path: "/registration", label: "Registration", icon: <UserPlus className="sidebar-icon" /> },
  { path: "/students", label: "Students", icon: <Users className="sidebar-icon" /> },
  { path: "/sports", label: "Sports", icon: <Dumbbell className="sidebar-icon" /> },
  { path: "/attendance", label: "Attendance", icon: <ClipboardCheck className="sidebar-icon" /> },
  { path: "/payments", label: "Payments", icon: <DollarSign className="sidebar-icon" /> },
  {/* path: "/settings", label: "Settings", icon: <Settings className="sidebar-icon" /> */},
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
      className={`bg-gradient-to-r from-purple-900 to-indigo-900 h-screen fixed left-0 top-0 z-20 sidebar hidden md:block transition-all duration-300 ease-in-out ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex flex-col h-full">
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'px-4'} h-16`}>
          {!collapsed ? (
            <div className="logo-container animate-pulse">
              <h1 className="text-xl font-bold">
                <span className="text-pink-300">Genisys</span>
                <span className="text-white"> Sports </span>
                <span className="text-pink-300">Club</span>
              </h1>
            </div>
          ) : (
            <div className="logo-container animate-pulse">
              <h1 className="text-xl font-bold">
                <span className="text-pink-300">GSC</span>
              </h1>
            </div>
          )}
        </div>
        
        <button 
          onClick={toggleCollapse}
          className="absolute top-4 -right-3 bg-purple-600 hover:bg-purple-700 text-white p-1 rounded-full shadow-md transition-all duration-200 transform hover:scale-110"
        >
          {collapsed ? 
            <ChevronRight className="h-4 w-4" /> : 
            <ChevronLeft className="h-4 w-4" />
          }
        </button>
        
        <div className={`flex-1 overflow-y-auto ${collapsed ? 'px-2' : 'px-4'} py-4`}>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`sidebar-link ${
                  location === item.path
                    ? "sidebar-link-active"
                    : "sidebar-link-inactive"
                } ${collapsed ? 'justify-center' : ''} group`}
                title={collapsed ? item.label : ''}
              >
                <div className={`${collapsed ? 'mr-0' : 'mr-3'} transition-transform duration-200 transform group-hover:scale-110`}>
                  {item.icon}
                </div>
                {!collapsed && <span>{item.label}</span>}
              </Link>
            ))}
            
            {/* Logout button */}
            <button
              onClick={handleLogout}
              className={`sidebar-link sidebar-link-inactive w-full text-left mt-8 ${collapsed ? 'justify-center' : ''} group`}
              title={collapsed ? 'Logout' : ''}
            >
              <div className={`${collapsed ? 'mr-0' : 'mr-3'} transition-transform duration-200 transform group-hover:scale-110`}>
                <LogOut className="sidebar-icon text-red-300" />
              </div>
              {!collapsed && <span className="text-red-300">Logout</span>}
            </button>
          </nav>
        </div>
      </div>
    </aside>
  );
}
