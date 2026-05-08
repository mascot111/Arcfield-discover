// src/components/ui/SearchBar.tsx
'use client';
import React from 'react';

export const SearchBar = () => {
  return (
    <div className="bg-[#faf9fa] pt-4 pb-2 px-4 sticky top-0 z-40">
      {/* Location Row */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <span className="material-symbols-outlined text-blue-600 mr-1 text-[20px]">
            location_on
          </span>
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider leading-none mb-0.5">
              Current Location
            </span>
            <span className="font-bold text-slate-900 font-serif leading-none">
              Accra, Ghana
            </span>
          </div>
        </div>
        
        {/* User Avatar / Profile Button Placeholder */}
        <button className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 overflow-hidden focus:outline-none active:scale-95 transition-transform">
          <img 
            src="https://api.dicebear.com/7.x/notionists/svg?seed=Genesis&backgroundColor=e2e8f0" 
            alt="User profile" 
            className="w-full h-full object-cover"
          />
        </button>
      </div>

      {/* Search Input */}
      <div className="relative w-full">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <span className="material-symbols-outlined text-slate-400">search</span>
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 sm:text-sm transition-colors shadow-sm"
          placeholder="Search restaurants, cafes, salons..."
        />
      </div>
    </div>
  );
};