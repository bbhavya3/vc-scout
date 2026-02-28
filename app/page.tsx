"use client";

import React, { useState, useMemo } from "react";
import { Download, Filter, Search, ArrowRight } from "lucide-react";
import Link from "next/link";

const MOCK_COMPANIES = [
  { id: "techflow", name: "TechFlow AI", sector: "SaaS", stage: "Seed", city: "San Francisco" },
  { id: "greenpulse", name: "GreenPulse", sector: "CleanTech", stage: "Series A", city: "Berlin" },
  { id: "healthsync", name: "HealthSync", sector: "HealthTech", stage: "Seed", city: "New York" },
  { id: "orbitaledge", name: "Orbital Edge", sector: "SpaceTech", stage: "Pre-Seed", city: "London" },
];

export default function DiscoveryPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Step 1: Real-time Search Logic
  const filteredCompanies = useMemo(() => {
    return MOCK_COMPANIES.filter((company) =>
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.sector.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.city.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="p-10 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900">Company Discovery</h1>
          <p className="text-slate-500 mt-1 font-medium">Identify high-growth signals from your thesis.</p>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition shadow-sm">
            <Download size={18} /> Export CSV
          </button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex items-center mb-8 focus-within:ring-2 focus-within:ring-indigo-100 transition">
        <div className="pl-4 text-slate-400"><Search size={20} /></div>
        <input 
          type="text" 
          placeholder="Search companies, sectors, or vibes..." 
          className="w-full p-3 outline-none text-slate-600 font-medium"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="flex items-center gap-2 px-4 py-2 hover:bg-slate-50 rounded-xl transition text-slate-600 font-semibold border-l ml-2">
          <Filter size={18} /> Filters
        </button>
      </div>

      {/* Discovery Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50/50 border-b border-slate-200 text-[11px] uppercase tracking-widest font-bold text-slate-400">
            <tr>
              <th className="px-8 py-5">Company</th>
              <th className="px-8 py-5">Sector</th>
              <th className="px-8 py-5">Stage</th>
              <th className="px-8 py-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredCompanies.length > 0 ? (
              filteredCompanies.map((company) => (
                <tr key={company.id} className="hover:bg-slate-50/50 transition group">
                  <td className="px-8 py-6">
                    <div className="font-bold text-slate-900 text-lg">{company.name}</div>
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-tighter">{company.city}</div>
                  </td>
                  <td className="px-8 py-6 text-sm font-semibold text-slate-600">{company.sector}</td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-wider border border-indigo-100">
                      {company.stage}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <Link 
                      href={`/companies/${company.id}?name=${encodeURIComponent(company.name)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-800 transition"
                    >
                      View Profile <ArrowRight size={14} />
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-8 py-10 text-center text-slate-400 font-medium">
                  No companies found matching "{searchQuery}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}