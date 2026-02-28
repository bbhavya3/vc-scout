"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, Trash2, Building2, ExternalLink, ListChecks } from "lucide-react";
import Link from "next/link";

export default function MyListsPage() {
  const [savedCompanies, setSavedCompanies] = useState<any[]>([]);

  // Load all saved companies from localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("my-saved-companies") || "[]");
    setSavedCompanies(data);
  }, []);

  // Remove a company from the global list
  const handleRemove = (id: string) => {
    const updatedList = savedCompanies.filter((c: any) => c.id !== id);
    localStorage.setItem("my-saved-companies", JSON.stringify(updatedList));
    setSavedCompanies(updatedList);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-10 font-sans text-slate-900">
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition font-medium mb-8 group w-fit">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Discovery
        </Link>

        {/* Page Header */}
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-600 p-3 rounded-2xl text-white shadow-lg shadow-indigo-100">
              <ListChecks size={28} />
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tight text-slate-900">My Scouting Lists</h1>
              <p className="text-slate-500 mt-1 font-medium">All companies currently under review.</p>
            </div>
          </div>
          <div className="bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm text-sm font-bold text-indigo-600">
            {savedCompanies.length} Total Saved
          </div>
        </div>

        {/* Companies Table */}
        {savedCompanies.length > 0 ? (
          <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50/50 border-b border-slate-200 text-[11px] uppercase tracking-widest font-bold text-slate-400">
                <tr>
                  <th className="px-8 py-5">Company</th>
                  <th className="px-8 py-5">Sector</th>
                  <th className="px-8 py-5">Date Added</th>
                  <th className="px-8 py-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {savedCompanies.map((company: any) => (
                  <tr key={company.id} className="hover:bg-slate-50/50 transition group">
                    <td className="px-8 py-6">
                      <div className="font-bold text-slate-900 flex items-center gap-3 text-lg">
                        <div className="p-2 bg-slate-100 rounded-lg text-slate-400 group-hover:bg-white transition-colors shadow-sm">
                          <Building2 size={18} />
                        </div>
                        {company.name}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold uppercase border border-slate-200">
                        {company.sector}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-sm text-slate-500 font-medium">
                      {new Date(company.timestamp || Date.now()).toLocaleDateString()}
                    </td>
                    <td className="px-8 py-6 text-right flex justify-end gap-2">
                      <Link 
                        href={`/companies/${company.id}?name=${encodeURIComponent(company.name)}`}
                        className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition"
                      >
                        <ExternalLink size={20} />
                      </Link>
                      <button 
                        onClick={() => handleRemove(company.id)}
                        className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition"
                      >
                        <Trash2 size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="h-80 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-[40px] bg-white/50 text-center">
            <div className="bg-white p-6 rounded-full shadow-sm border border-slate-100 mb-4">
              <Building2 size={40} className="text-slate-200" />
            </div>
            <p className="text-slate-900 font-bold text-xl">Your list is empty</p>
            <p className="text-slate-400 font-medium mt-1">Start scouting from the Discovery page.</p>
            <Link href="/" className="mt-8 bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-slate-800 transition shadow-lg shadow-slate-200">
              Go to Discovery
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}