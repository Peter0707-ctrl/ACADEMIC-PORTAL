import type { Metadata } from 'next';
import './globals.css';
import NotificationModal from '@/components/notification-modal';
import { NewYearWishes2027 } from '@/components/NewYearWishes2027';

export const metadata: Metadata = {
  title: 'UniversalEd Primary — Primary & Nursery School Portal',
  description: 'Dedicated cloud platform for primary, nursery, and kindergarten schools.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F3FAF5] text-slate-800 antialiased font-sans">
        <NewYearWishes2027 />
        {children}
        <NotificationModal />
      </body>
    </html>
  );
}
