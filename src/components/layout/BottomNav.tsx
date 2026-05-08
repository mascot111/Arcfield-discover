'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const BottomNav = () => {
  const pathname = usePathname();

  // Helper function to determine if a path is active
  const isActive = (path: string) => pathname === path;

  return (
    <nav className="md:hidden fixed bottom-0 w-full z-50 rounded-t-[2rem] bg-white/90 backdrop-blur-xl shadow-[0_-4px_24px_rgba(0,0,0,0.06)] flex justify-around items-center px-4 pb-6 pt-3 border-t border-slate-100">
      {/* Home Tab */}
      <Link 
        href="/" 
        className={`flex flex-col items-center justify-center transition-all duration-200 ${
          isActive('/') 
            ? 'text-blue-700 font-bold transform scale-105' 
            : 'text-slate-500 hover:text-blue-600'
        }`}
      >
        <span 
          className="material-symbols-outlined mb-1 text-2xl" 
          style={isActive('/') ? { fontVariationSettings: "'FILL' 1" } : {}}
        >
          home
        </span>
        <span className="text-[10px] uppercase tracking-wider font-semibold">
          Home
        </span>
      </Link>

      {/* Search Tab */}
      <Link 
        href="/search" 
        className={`flex flex-col items-center justify-center transition-all duration-200 ${
          isActive('/search') 
            ? 'text-blue-700 font-bold transform scale-105' 
            : 'text-slate-500 hover:text-blue-600'
        }`}
      >
        <span 
          className="material-symbols-outlined mb-1 text-2xl" 
          style={isActive('/search') ? { fontVariationSettings: "'FILL' 1" } : {}}
        >
          search
        </span>
        <span className="text-[10px] uppercase tracking-wider font-semibold">
          Search
        </span>
      </Link>

      {/* Favorites Tab */}
      <Link 
        href="/favorites" 
        className={`flex flex-col items-center justify-center transition-all duration-200 ${
          isActive('/favorites') 
            ? 'text-blue-700 font-bold transform scale-105' 
            : 'text-slate-500 hover:text-blue-600'
        }`}
      >
        <span 
          className="material-symbols-outlined mb-1 text-2xl" 
          style={isActive('/favorites') ? { fontVariationSettings: "'FILL' 1" } : {}}
        >
          favorite
        </span>
        <span className="text-[10px] uppercase tracking-wider font-semibold">
          Favorites
        </span>
      </Link>

      {/* Explore Tab */}
      <Link 
        href="/explore" 
        className={`flex flex-col items-center justify-center transition-all duration-200 ${
          isActive('/explore') 
            ? 'text-blue-700 font-bold transform scale-105' 
            : 'text-slate-500 hover:text-blue-600'
        }`}
      >
        <span 
          className="material-symbols-outlined mb-1 text-2xl" 
          style={isActive('/explore') ? { fontVariationSettings: "'FILL' 1" } : {}}
        >
          explore
        </span>
        <span className="text-[10px] uppercase tracking-wider font-semibold">
          Explore
        </span>
      </Link>
    </nav>
  );
};