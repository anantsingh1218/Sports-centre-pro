import React, { useState, useEffect } from "react";
import Sidebar from "./sidebar";
import MobileNavbar from "./mobile-navbar";

interface MainLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

// Create a context to share sidebar collapsed state
export const SidebarContext = React.createContext({
  collapsed: false,
  setCollapsed: (value: boolean) => {}
});

export default function MainLayout({ children, title, subtitle }: MainLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <SidebarContext.Provider value={{ collapsed, setCollapsed }}>
      <div className="min-h-screen bg-background">
        {/* Sidebar */}
        <Sidebar />

        {/* Mobile Navigation */}
        <MobileNavbar />

        {/* Main content */}
        <div className={`transition-all duration-300 ${mounted ? (collapsed ? 'md:pl-20' : 'md:pl-64') : ''} main-content`}>
          <main className="relative overflow-y-auto focus:outline-none pt-16 md:pt-4 min-h-screen">
            <div className="py-6">
              <div className="px-4 sm:px-6 md:px-8">
                {/* Page header */}
                {(title || subtitle) && (
                  <div className="mb-8">
                    {title && <h1 className="text-2xl font-bold text-slate-900">{title}</h1>}
                    {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
                  </div>
                )}
                
                {/* Content */}
                {children}
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
