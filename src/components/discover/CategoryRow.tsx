// src/components/discover/CategoryRow.tsx
'use client';
import React, { useState } from 'react';

const CATEGORIES = [
  'All',
  'Restaurants',
  'Cafes',
  'Ice Cream',
  'Fashion',
  'Salons',
  'Barbershops',
  'Lounges',
];

export const CategoryRow = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div className="w-full overflow-x-auto pb-4 pt-2 px-4 scrollbar-hide">
      <div className="flex space-x-2 w-max">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap border ${
                isActive
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
};