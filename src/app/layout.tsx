// src/app/layout.tsx
import './globals.css'; // This assumes globals.css is now in src/app/
import { BottomNav } from '@/components/layout/BottomNav';

export const metadata = {
  title: 'Arcfield Discover',
  description: 'Verified business discovery in Accra',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Trust signals & Icons */}
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Serif:wght@400;700&family=Inter:wght@400;500;600&family=Public+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#faf9fa] text-[#1b1c1d] font-body min-h-screen antialiased">
        
        {/* Main page content (Home, Search, Profile) */}
        {children}

        {/* Persistent Navigation */}
        <BottomNav />
        
      </body>
    </html>
  );
}