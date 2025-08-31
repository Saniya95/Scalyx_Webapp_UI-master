"use client";
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Checkbox } from '@/components/ui/checkbox';
import ProductsOfInterestDialog from './ProductsOfInterestDialog';
import LikedProductsDialog from './LikedProductsDialog';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

function RowAction() {
  const [openPOI, setOpenPOI] = useState(false);
  const router = useRouter();
  const [openLiked, setOpenLiked] = useState(false);
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="h-8 w-8 rounded-md hover:bg-gray-100 flex items-center justify-center cursor-pointer">⋮</button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[200px] p-0 overflow-hidden">
          <DropdownMenuItem className="py-2.5 text-[13px]" onClick={() => router.push('/customers/customer-insights')}>Customer Insights</DropdownMenuItem>
          <DropdownMenuItem className="py-2.5 text-[13px]" onClick={() => router.push('/customers/order-history')}>Order History</DropdownMenuItem>
          <DropdownMenuItem className="py-2.5 text-[13px]" onClick={()=>setOpenPOI(true)}>Products of Interest</DropdownMenuItem>
          <DropdownMenuItem className="py-2.5 text-[13px]" onClick={() => setOpenLiked(true)}>Liked Products</DropdownMenuItem>
          <DropdownMenuItem className="py-2.5 text-[13px]" onClick={() => router.push('/customers/abandoned-carts')}>Abandoned Carts</DropdownMenuItem>
          <DropdownMenuItem className="py-2.5 text-[13px]" onClick={() => alert('Edit: Not implemented yet')}>Edit</DropdownMenuItem>
          <DropdownMenuItem className="py-2.5 text-[13px] text-red-600" onClick={() => alert('Deactivate: Not implemented yet')}>Deactivate</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ProductsOfInterestDialog open={openPOI} onClose={()=>setOpenPOI(false)} />
      <LikedProductsDialog open={openLiked} onClose={() => setOpenLiked(false)} />
    </>
  );
}

export default function DatabaseTable() {
  const [tab, setTab] = useState<'active' | 'deactivated'>('active');
  return (
    <div className="bg-white rounded-lg border">
      <div className="px-4 py-3 flex items-center justify-end border-b">
        <div className="text-[12px] text-gray-500">Total Customers: 2,345</div>
      </div>
      <div className="px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <input className="w-full rounded-md border px-3 py-2 text-[13px]" placeholder="Search customer" />
          </div>
        </div>
      </div>

      <div className="px-4">
        <div className="flex gap-6 border-b border-gray-200">
          <button
            className={`text-[13px] pb-2 -mb-[1px] ${
              tab === 'active'
                ? 'text-gray-900 font-medium border-b-2 border-gray-900'
                : 'text-gray-500 hover:text-gray-800'
            }`}
            onClick={() => setTab('active')}
          >
            Active
          </button>
          <button
            className={`text-[13px] pb-2 -mb-[1px] ${
              tab === 'deactivated'
                ? 'text-gray-900 font-medium border-b-2 border-gray-900'
                : 'text-gray-500 hover:text-gray-800'
            }`}
            onClick={() => setTab('deactivated')}
          >
            Deactivated
          </button>
        </div>
      </div>

      <div className="overflow-auto max-h-[480px]">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-white shadow-xs">
            <tr className="text-gray-500">
              <th className="w-10 px-3 py-2 text-left"><Checkbox /></th>
              <th className="px-3 py-2 text-left">Name</th>
              <th className="px-3 py-2 text-left">Phone Number</th>
              <th className="px-3 py-2 text-left">Email</th>
              <th className="px-3 py-2 text-left">Last Order</th>
              <th className="px-3 py-2 text-left">Total Spend</th>
              <th className="px-3 py-2 text-left">AOV</th>
              <th className="px-3 py-2 text-left">Repeat Customer</th>
              <th className="w-10"></th>
            </tr>
          </thead>
          <tbody>
            {(tab === 'active' ? [1,2,3,4,5,6,7,8,9,10,11] : [1,2,3]).map((i)=> (
              <tr key={i} className="border-t">
                <td className="px-3 py-3"><Checkbox /></td>
                <td className="px-3 py-3">Aaron Anderson</td>
                <td className="px-3 py-3">+1 456 485 3294</td>
                <td className="px-3 py-3">aaronand@gmail.com</td>
                <td className="px-3 py-3">18.12.2024</td>
                <td className="px-3 py-3">$12,892.00</td>
                <td className="px-3 py-3">$3,456.00</td>
                <td className="px-3 py-3">Yes</td>
                <td className="px-1 py-3 text-right"><RowAction /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
