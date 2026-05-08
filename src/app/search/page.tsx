'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { BusinessCard } from '@/components/discover/BusinessCard';
import { supabase } from '@/lib/supabase';

export default function SearchPage() {
  // --- Data Fetching State ---
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // --- Filter State ---
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [openNowOnly, setOpenNowOnly] = useState(false);
  const [activePrice, setActivePrice] = useState<string | null>(null);

  // --- Fetch Live Data on Mount ---
  useEffect(() => {
    async function fetchCatalogue() {
      const { data, error } = await supabase
        .from('businesses')
        .select('*')
        .order('business_name', { ascending: true });
        
      if (data) {
        setBusinesses(data);
      }
      setIsLoading(false);
    }
    fetchCatalogue();
  }, []);

  // --- Derived State: Filtering Logic ---
  const filteredResults = useMemo(() => {
    return businesses.filter((business) => {
      // 1. Keyword Match (Name or Neighbourhood)
      const matchesSearch = 
        business.business_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        business.neighbourhood?.toLowerCase().includes(searchQuery.toLowerCase());
      
      // 2. Category Match (Simplified for MVP)
      const matchesCategory = activeCategory === 'All' || true; // Will connect to category_id later
      
      // 3. Price Match
      const matchesPrice = activePrice ? business.price_range === activePrice : true;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchQuery, activeCategory, activePrice, businesses]);

  return (
    <main className="min-h-screen bg-[#faf9fa] pb-24">
      
      {/* Sticky Header & Search Bar */}
      <div className="sticky top-0 z-40 bg-[#faf9fa] pt-4 pb-3 px-4 shadow-sm border-b border-slate-100">
        <div className="relative w-full mb-3">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-blue-600 font-bold">search</span>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-2xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 sm:text-sm transition-all shadow-sm font-medium text-slate-900"
            placeholder="Search places or areas (e.g., Osu)..."
          />
        </div>

        {/* Filter Chips Row */}
        <div className="flex space-x-2 overflow-x-auto scrollbar-hide pb-1">
          {/* Price Range Pills */}
          {(['$', '$$', '$$$', '$$$$'] as const).map((price) => (
            <button
              key={price}
              onClick={() => setActivePrice(activePrice === price ? null : price)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border shadow-sm whitespace-nowrap ${
                activePrice === price
                  ? 'bg-slate-800 text-white border-slate-800'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {price}
            </button>
          ))}
        </div>
      </div>

      {/* Results Section */}
      <div className="px-4 mt-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-serif font-bold text-slate-900">
            {isLoading ? 'Loading...' : `${filteredResults.length} Results`}
          </h2>
        </div>

        {/* Dynamic List Render */}
        {isLoading ? (
          <div className="flex justify-center p-8">
             <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredResults.length > 0 ? (
          <div className="flex flex-col space-y-4">
            {filteredResults.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center pt-16 pb-8 text-center px-4">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-4xl text-slate-400">search_off</span>
            </div>
            <h3 className="text-xl font-serif font-bold text-slate-900 mb-2">No places found</h3>
            <p className="text-slate-500 max-w-xs mb-6">
              We couldn't find anything matching your filters in Accra.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}