"use client";

import React from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { LayoutGrid, List, Sparkles } from "lucide-react";
import { usePathname } from "next/navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  // Active link style function
  const isActive = (path: string) => pathname === path;

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-[#F9FAFB] text-slate-900 flex`}>
        
        {/* --- GLOBAL SIDEBAR --- */}
        <aside className="w-64 h-screen bg-white border-r border-slate-200 sticky top-0 flex flex-col p-6 z-50">
          {/* Logo Section */}
          <div className="flex items-center gap-2 mb-10 px-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg text-white shrink-0">
              <Sparkles size={20} fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900 block">
              VibeScout
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 space-y-2 overflow-y-auto">
            <Link 
              href="/" 
              className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 font-semibold ${
                isActive('/') 
                  ? 'bg-indigo-50 text-indigo-600 shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <LayoutGrid size={20} /> 
              <span>Discovery</span>
            </Link>
            
            <Link 
              href="/lists" 
              className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 font-semibold ${
                isActive('/lists') 
                  ? 'bg-indigo-50 text-indigo-600 shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <List size={20} /> 
              <span>My Lists</span>
            </Link>
          </nav>

          {/* Bottom Status Card */}
          <div className="mt-auto p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">System Status</p>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              AI Engine Live
            </div>
          </div>
        </aside>

        {/* --- MAIN CONTENT AREA --- */}
        <main className="flex-1 min-h-screen overflow-y-auto">
          {children}
        </main>

      </body>
    </html>
  );
}