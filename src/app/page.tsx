// src/app/page.tsx
import { SearchBar } from '@/components/ui/SearchBar';
import { CategoryRow } from '@/components/discover/CategoryRow';
import { BusinessCard } from '@/components/discover/BusinessCard';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export default async function Home() {
  // 1. Fetch the live data directly from your Supabase PostgreSQL database
  const { data: businesses, error } = await supabase
    .from('businesses')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching businesses:', error);
  }

  // 2. Define the arrays so the UI can map over them safely
  // If businesses is null, it falls back to an empty array [] to prevent crashes
  const trendingBusinesses = businesses?.slice(0, 2) || [];
  const recentlyAdded = businesses?.slice(2) || [];

  return (
    <main className="min-h-screen bg-[#faf9fa] pb-24">
      {/* Top Sticky Header & Categories */}
      <div className="sticky top-0 z-40 bg-[#faf9fa]">
        <SearchBar />
        <CategoryRow />
      </div>

      {/* Main Content Area */}
      <div className="px-4 mt-2 space-y-8">
        
        {/* Section 1: Trending This Week */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h2 className="font-serif text-2xl font-bold text-slate-900 leading-tight">
              Trending This <br /> Week
            </h2>
            <Link href="/search?filter=trending" className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
              View All
            </Link>
          </div>
          
          <div className="flex flex-col space-y-4">
            {trendingBusinesses.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        </section>

        {/* Section 2: Recently Added / Open Now */}
        <section>
          <div className="flex justify-between items-end mb-4 pt-2">
            <h2 className="font-serif text-2xl font-bold text-slate-900 leading-tight">
              Recently Added
            </h2>
          </div>
          
          <div className="flex flex-col space-y-4">
            {recentlyAdded.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        </section>
        
        {/* End of List Spacer */}
        <div className="h-8 flex justify-center items-center">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mx-1"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mx-1"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mx-1"></div>
        </div>

      </div>
    </main>
  );
}