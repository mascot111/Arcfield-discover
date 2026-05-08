// src/app/favorites/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { BusinessCard } from '@/components/discover/BusinessCard';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function checkAuthAndFetch() {
      // 1. Get current logged-in user
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (user) {
        // 2. Fetch from favorites table, joining the businesses table data!
        const { data, error } = await supabase
          .from('favorites')
          .select(`
            id,
            businesses (*)
          `)
          .eq('user_id', user.id);

        if (!error && data) {
          // Extract the nested business objects
          const businesses = data.map((item: any) => item.businesses);
          setFavorites(businesses);
        }
      }
      setIsLoading(false);
    }
    
    checkAuthAndFetch();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.reload(); // Refresh to clear state
  };

  // --- UI: Not Logged In ---
  if (!isLoading && !user) {
    return (
      <main className="min-h-screen bg-[#faf9fa] flex flex-col items-center justify-center p-6 text-center pb-24">
        <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
          <span className="material-symbols-outlined text-4xl text-blue-300">lock</span>
        </div>
        <h1 className="text-2xl font-serif font-bold text-slate-900 mb-3">Save Your Curations</h1>
        <p className="text-slate-500 max-w-xs mb-8">
          Sign in to save your favorite businesses and access them anywhere.
        </p>
        <Link href="/login" className="bg-blue-600 text-white px-8 py-3.5 rounded-xl font-bold shadow-sm">
          Sign In or Sign Up
        </Link>
      </main>
    );
  }

  // --- UI: Logged In ---
  return (
    <main className="min-h-screen bg-[#faf9fa] pb-24">
      <div className="pt-10 pb-6 px-5 sticky top-0 z-40 bg-[#faf9fa]/90 backdrop-blur-md border-b border-slate-100 flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-serif font-bold text-slate-900 leading-tight mb-2">Saved <br /> Curations</h1>
          <p className="text-slate-500 text-sm max-w-[200px]">Your archived selections.</p>
        </div>
        <button onClick={handleSignOut} className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:text-red-500 transition-colors" title="Sign Out">
          <span className="material-symbols-outlined text-[20px]">logout</span>
        </button>
      </div>

      <div className="px-4 mt-6">
        {isLoading ? (
          <div className="flex justify-center pt-10">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : favorites.length > 0 ? (
          <div className="flex flex-col space-y-6">
            {favorites.map((business) => (
              business && <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center pt-16 pb-8 text-center px-4">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-4xl text-slate-400">bookmark_border</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3">No curations yet</h3>
            <p className="text-slate-500 max-w-xs mb-8">Explore Accra to find your next favorite spot.</p>
            <Link href="/search" className="bg-blue-600 text-white px-8 py-3.5 rounded-xl font-bold shadow-sm">
              Start Exploring
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}