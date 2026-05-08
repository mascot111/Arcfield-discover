import Image from 'next/image';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Badge } from '@/components/ui/Badge';

export default async function BusinessProfile({ params }: { params: { id: string } }) {
  // 1. Fetch live data from Supabase businesses table
  const { data: business, error } = await supabase
    .from('businesses')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !business) {
    notFound();
  }

  // logic for Open status (to be replaced with actual schedule logic later)
  const isOpen = true;

  return (
    <main className="min-h-screen bg-[#faf9fa] pb-24">
      {/* Cover Image */}
      <div className="relative w-full h-72 bg-slate-200">
        <img
          src={business.cover_image}
          alt={business.business_name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative -mt-6 bg-[#faf9fa] rounded-t-3xl px-5 pt-6 space-y-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">
            {business.business_name}
          </h1>
          <div className="flex items-center space-x-2">
            <Badge 
              variant={isOpen ? 'open' : 'closed'} 
              text={isOpen ? 'Open Now' : 'Closed'} 
            />
            <span className="text-sm text-slate-500 font-medium">{business.neighbourhood}</span>
          </div>
        </div>

        {/* PRD REQUIREMENT: WhatsApp Primary Action */}
        <a 
          href={`https://wa.me/${business.whatsapp_number}`}
          className="w-full bg-[#25D366] text-white py-4 rounded-xl font-bold flex items-center justify-center shadow-md active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined mr-2">chat</span>
          Message on WhatsApp
        </a>

        {/* Verification Trust Signal */}
        <div className="pt-4 border-t border-slate-100 text-center">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center">
            <span className="material-symbols-outlined text-sm mr-1">verified_user</span>
            Last Verified: {new Date(business.last_verified_at).toLocaleDateString()}
          </p>
        </div>
      </div>
    </main>
  );
}