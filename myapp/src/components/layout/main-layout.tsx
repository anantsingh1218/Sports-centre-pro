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
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
        {/* Animated background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>


        {/* Sidebar */}
        <Sidebar />

        {/* Mobile Navigation */}
        <MobileNavbar />

        {/* Main content */}
        <div className={`transition-all duration-300 ${mounted ? (collapsed ? 'md:pl-20' : 'md:pl-64') : ''} main-content relative z-10`}>
          <main className="relative overflow-y-auto focus:outline-none pt-16 md:pt-0 min-h-screen">
            <div className="py-6 md:py-8">
              <div className="px-4 sm:px-6 md:px-8">
                {/* Page header - Futuristic style */}
                {(title || subtitle) && (
                  <div className="mb-8 relative">
                    {/* Decorative line */}
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-600 rounded-full shadow-lg shadow-cyan-500/50"></div>
                    
                    <div className="pl-6">
                      {title && (
                        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-3">
                          {title}
                          <span className="inline-block h-2 w-2 bg-cyan-400 rounded-full animate-pulse"></span>
                        </h1>
                      )}
                      {subtitle && (
                        <p className="mt-2 text-sm text-slate-400 flex items-center gap-2">
                          <span className="inline-block h-1 w-1 bg-blue-400 rounded-full"></span>
                          {subtitle}
                        </p>
                      )}
                    </div>

                    {/* Glowing line under header */}
                    <div className="mt-4 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
                  </div>
                )}
                
                {/* Content with glass effect container */}
                <div className="relative">
                  {children}
                </div>
              </div>
            </div>
          </main>
        </div>

        {/* Scanline effect */}
        <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(transparent_50%,rgba(6,182,212,0.02)_50%)] bg-[length:100%_4px] z-50"></div>
      </div>
    </SidebarContext.Provider>
  );
}