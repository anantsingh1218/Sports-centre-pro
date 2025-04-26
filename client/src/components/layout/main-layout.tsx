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
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Mobile Navigation */}
      <MobileNavbar />

      {/* Main content */}
      <div className="flex flex-col flex-1 w-0 overflow-hidden ml-64 main-content-mobile md:ml-64">
        <main className="relative flex-1 overflow-y-auto focus:outline-none pt-16 md:pt-0">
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
