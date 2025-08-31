"use client";
import KPIHeader from '@/customers/components/database/KPIHeader';
import DatabaseTable from '@/customers/components/database/DatabaseTable';
import IntelligencePanel from '@/customers/components/shared/IntelligencePanel';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Upload, Download, Image as ImageIcon } from 'lucide-react';

export default function CustomersPage() {
  return (
    <div className="pb-10">
      <div className='pt-2'>
        <header className='flex items-center justify-between mb-4'>
          <h1 className='text-[18px] font-semibold'>Customer Database</h1>
          <div className='flex items-center gap-3'>
            <select className='border rounded-md text-[13px] px-3 py-2'>
              <option>Store A</option>
            </select>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className='bg-[#1A1A1A] text-white text-[13px] rounded-md px-4 py-2.5'>+ Add Customer</button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[200px] p-0 overflow-hidden">
                <DropdownMenuItem className="py-2.5 text-[13px] gap-2">
                  <Upload className="size-4" />
                  Export
                </DropdownMenuItem>
                <DropdownMenuItem className="py-2.5 text-[13px] gap-2">
                  <Download className="size-4" />
                  Import
                </DropdownMenuItem>
                <DropdownMenuItem className="py-2.5 text-[13px] gap-2">
                  <ImageIcon className="size-4" />
                  Download Image
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <KPIHeader />

        <div className="grid grid-cols-12 gap-6 mt-4">
          <div className="col-span-12 xl:col-span-12">
            <DatabaseTable />
          </div>
        </div>
      </div>

      <IntelligencePanel />
    </div>
  );
}
