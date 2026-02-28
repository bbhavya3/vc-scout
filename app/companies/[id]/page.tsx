"use client";

import React, { useState, useEffect, use } from "react";
import { Sparkles, Globe, ArrowLeft, CheckCircle2, Clock, Tag, ListPlus } from "lucide-react";
import Link from "next/link";

export default function CompanyProfile({ params }: { params: Promise<{ id: string }> }) {
  // 1. Next.js 15+ fix: Unwrap the params promise
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  const [enriching, setEnriching] = useState(false);
  const [data, setData] = useState<any>(null);
  const [companyName, setCompanyName] = useState<string>("");

  // 2. Load cached data and determine name from URL
  useEffect(() => {
    // Check if we already enriched this company before
    const cachedData = localStorage.getItem(`enrich-${id}`);
    if (cachedData) {
      setData(JSON.parse(cachedData));
    }

    // Pull the name from the URL (?name=...) if available, otherwise capitalize ID
    const nameFromUrl = new URLSearchParams(window.location.search).get("name");
    setCompanyName(nameFromUrl || id.charAt(0).toUpperCase() + id.slice(1));
  }, [id]);

  // 3. Functional Save to List (Saves to 'my-saved-companies' in LocalStorage)
  const handleSaveToList = () => {
    const savedLists = JSON.parse(localStorage.getItem("my-saved-companies") || "[]");
    
    // Avoid duplicates
    if (!savedLists.find((item: any) => item.id === id)) {
      const companyToSave = {
        id,
        name: companyName,
        sector: data?.keywords?.[0] || "General",
        timestamp: new Date().toISOString()
      };
      
      const updatedList = [...savedLists, companyToSave];
      localStorage.setItem("my-saved-companies", JSON.stringify(updatedList));
      alert(`✅ ${companyName} added to My Lists!`);
    } else {
      alert("This company is already in your list.");
    }
  };

  // 4. Trigger Groq AI Enrichment
  const handleEnrich = async () => {
    setEnriching(true);
    try {
      const res = await fetch("/api/enrich", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Passes the website URL to your backend route
        body: JSON.stringify({ url: "https://openai.com" }), 
      });
      
      const result = await res.json();
      if (result.error) throw new Error(result.error);

      setData(result);
      localStorage.setItem(`enrich-${id}`, JSON.stringify(result));
    } catch (err) {
      console.error("Enrichment failed", err);
      alert("Enrichment failed. Please check your API keys.");
    } finally {
      setEnriching(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "Pending...";
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? "Invalid Date" : date.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-10 font-sans text-slate-900">
      <div className="max-w-5xl mx-auto">
        {/* Navigation & Header Actions */}
        <div className="flex justify-between items-center mb-10">
          <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition font-medium group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Discovery
          </Link>
          
          <div className="flex gap-3">
            <button 
              onClick={handleSaveToList}
              className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-semibold bg-white hover:shadow-md transition active:scale-95"
            >
              <ListPlus size={16} /> Save to List
            </button>
            
            <button
              onClick={handleEnrich}
              disabled={enriching}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg font-bold transition shadow-md active:scale-95
                ${enriching ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
            >
              <Sparkles size={18} className={enriching ? "animate-spin" : ""} />
              {enriching ? "Scaling AI..." : "Enrich Profile"}
            </button>
          </div>
        </div>

        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight">{companyName} Intelligence</h1>
          <p className="text-slate-500 mt-2 font-medium italic text-sm">Reference ID: {id}</p>
        </div>

        {/* AI Content Section */}
        {data ? (
          <div className="grid gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3">AI Thesis Summary</h3>
              <p className="text-xl text-slate-700 leading-relaxed font-medium">{data.summary}</p>
            </section>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold mb-4 border-b pb-3 text-slate-800">Core Capabilities</h3>
                <ul className="space-y-3">
                  {data.whatTheyDo?.map((item: string, i: number) => (
                    <li key={i} className="flex gap-3 items-start text-slate-600 text-sm">
                      <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold mb-4 border-b pb-3 text-slate-800">Market Signals</h3>
                <ul className="space-y-3">
                  {data.signals?.map((signal: string, i: number) => (
                    <li key={i} className="flex gap-3 items-start text-slate-600 text-sm bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <Sparkles size={14} className="text-indigo-500 mt-1 shrink-0" /> {signal}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="font-bold mb-4 text-slate-800 flex items-center gap-2"><Tag size={16}/> Industry Keywords</h3>
              <div className="flex flex-wrap gap-2">
                {data.keywords?.map((tag: string, i: number) => (
                  <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold border border-indigo-100">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Source Meta Information */}
            <div className="flex justify-between items-center mt-6 px-2 text-[11px] text-slate-400 font-bold uppercase tracking-widest">
              <span className="flex items-center gap-1.5"><Globe size={12}/> {data.sources?.[0]?.url || "Source: Live Web Scrape"}</span>
              <span className="flex items-center gap-1.5"><Clock size={12}/> Last Scraped: {formatDate(data.sources?.[0]?.timestamp)}</span>
            </div>
          </div>
        ) : (
          <div className="h-80 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-3xl bg-white/50">
            <Sparkles size={32} className="text-indigo-200 mb-4" />
            <p className="text-slate-500 font-bold">Profile needs AI enrichment</p>
            <p className="text-slate-400 text-sm mt-1">Click the button above to generate scouting intelligence.</p>
          </div>
        )}
      </div>
    </div>
  );
}