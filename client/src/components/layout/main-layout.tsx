import React from "react";
import Sidebar from "./sidebar";
import MobileNavbar from "./mobile-navbar";

interface MainLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export default function MainLayout({ children, title, subtitle }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Mobile Navigation */}
      <MobileNavbar />

      {/* Main content */}
      <div className="main-content">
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
  );
}
