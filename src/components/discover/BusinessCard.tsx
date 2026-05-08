'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { supabase } from '@/lib/supabase';

export function BusinessCard({ business }: { business: any }) {
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  // 1. Check if the user is logged in and if they already saved this business
  useEffect(() => {
    async function checkState() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
        const { data } = await supabase
          .from('favorites')
          .select('id')
          .eq('user_id', user.id)
          .eq('business_id', business.id)
          .maybeSingle(); // maybeSingle prevents errors if no record is found
        
        if (data) setIsSaved(true);
      }
    }
    checkState();
  }, [business.id]);

  // 2. Handle the Bookmark Click
  const toggleSave = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevents the click from navigating to the business profile
    
    if (!userId) {
      alert("Please sign in to save your favorite spots!");
      // In a production app, you might redirect to /login here
      return;
    }

    setIsSaving(true);
    
    if (isSaved) {
      // Remove from favorites
      await supabase
        .from('favorites')
        .delete()
        .eq('user_id', userId)
        .eq('business_id', business.id);
      setIsSaved(false);
    } else {
      // Add to favorites
      await supabase
        .from('favorites')
        .insert({ user_id: userId, business_id: business.id });
      setIsSaved(true);
    }
    
    setIsSaving(false);
  };

  // Safe fallback if data is missing
  if (!business) return null;

  const isOpen = true; // Placeholder for actual schedule logic

  return (
    <Link href={`/business/${business.id}`} className="block w-full">
      <div className="bg-white rounded-3xl p-3 shadow-sm border border-slate-100 flex items-center space-x-4 active:scale-[0.98] transition-transform relative overflow-hidden">
        
        {/* Image Container */}
        <div className="w-24 h-24 rounded-2xl bg-slate-100 flex-shrink-0 relative overflow-hidden">
          <img 
            src={business.cover_image} 
            alt={business.business_name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info Container */}
        <div className="flex-1 min-w-0 py-1">
          <h3 className="font-serif font-bold text-slate-900 text-lg leading-tight mb-1 truncate">
            {business.business_name}
          </h3>
          
          <p className="text-sm text-slate-500 font-medium mb-2 truncate">
            {business.neighbourhood} • {business.price_range}
          </p>
          
          <div className="flex items-center space-x-2">
            <Badge variant={isOpen ? 'open' : 'closed'} text={isOpen ? 'Open' : 'Closed'} />
            {business.is_verified && (
              <span className="material-symbols-outlined text-[#D4AF37] text-sm" title="Verified">
                verified
              </span>
            )}
          </div>
        </div>

        {/* Interactive Bookmark Button */}
        <button 
          onClick={toggleSave}
          disabled={isSaving}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm transition-colors z-10
            ${isSaved ? 'text-blue-600' : 'text-slate-400'} 
            ${isSaving ? 'opacity-50' : 'hover:bg-slate-50'}`}
        >
          <span className={`material-symbols-outlined text-[20px] ${isSaved ? 'fill-current' : ''}`}>
            {isSaving ? 'hourglass_empty' : 'bookmark'}
          </span>
        </button>
      </div>
    </Link>
  );
}