"use client";
import { ReactNode } from 'react';
import SupplierSidebar from '@/customers/components/layout/Sidebar';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex bg-gray-50 pt-2">
      <div className='fixed top-[105px] left-0 z-20'>
        <SupplierSidebar />
      </div>
      <main className="flex-1 px-6 ml-[95px]">
        {children}
      </main>
    </div>
  );
}
