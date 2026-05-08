// src/components/ui/Badge.tsx
import React from 'react';

type BadgeVariant = 'open' | 'closed' | 'verified' | 'category' | 'neutral';

interface BadgeProps {
  variant: BadgeVariant;
  text: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ variant, text, icon }) => {
  const baseStyles = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide";
  
  const variants = {
    open: "bg-[#E6F4EA] text-[#0D652D]", // High-contrast green for outdoor visibility
    closed: "bg-[#FCE8E6] text-[#C5221F]", // Muted red
    verified: "bg-[#FEF7E0] text-[#B06000] border border-[#FADB14]", // Gold/Amber trust signal
    category: "bg-white text-slate-800 border border-slate-200 shadow-sm", // Category pills
    neutral: "bg-slate-100 text-slate-600", // e.g., price range
  };

  return (
    <span className={`${baseStyles} ${variants[variant]}`}>
      {icon && <span className="mr-1.5 flex-shrink-0">{icon}</span>}
      {text}
    </span>
  );
};