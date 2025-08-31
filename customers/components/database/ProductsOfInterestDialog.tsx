"use client";
import DialogContent, { Dialog, DialogBody, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { ChevronsUpDown } from 'lucide-react';

export default function ProductsOfInterestDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const items = [
    { img: '/media/products/40.png', name: 'Emerald Shine', meta: 'Yellow Gold, Size: 7, CTW: 2', brand: 'Famous Brand', sku: '23456798', viewedOn: 'Web', viewingTime: '1:22 min' },
    { img: '/media/products/41.png', name: 'Eternal Spark', meta: 'White Gold, Size: 6, CTW: 1.6', brand: 'Famous Brand', sku: '23456745', viewedOn: 'Catalog', viewingTime: '0:48 min' },
    { img: '/media/products/42.png', name: 'Infinity Cluster', meta: 'White Gold, Size: 10, CTW: 2.4', brand: 'Famous Brand', sku: '09847563', viewedOn: 'Catalog', viewingTime: '2:35 min' },
    { img: '/media/products/43.png', name: 'Radiance Eternity', meta: 'White Gold, Size: 8, CTW: 4', brand: 'Famous Brand', sku: '02837463', viewedOn: 'Web', viewingTime: '1:05 min' },
  ];
  return (
    <Dialog open={open}>
      <DialogContent className="max-w-[1200px] w-[95vw] p-0">
        <DialogHeader className="px-6 pt-5 pb-4 border-b">
          <DialogTitle className="text-[16px] font-semibold">Products of Interest</DialogTitle>
        </DialogHeader>
        <DialogBody className="px-0 py-0">
          <div className="px-6 pb-4 pt-3">
            <div className="grid grid-cols-12 text-[12px] text-gray-500">
              <div className="col-span-5 flex items-center gap-1">Product <ChevronsUpDown className="size-3.5 text-gray-400" /></div>
              <div className="col-span-2 flex items-center gap-1">Brand <ChevronsUpDown className="size-3.5 text-gray-400" /></div>
              <div className="col-span-2 flex items-center gap-1">SKU <ChevronsUpDown className="size-3.5 text-gray-400" /></div>
              <div className="col-span-1 flex items-center gap-1">Viewed On <ChevronsUpDown className="size-3.5 text-gray-400" /></div>
              <div className="col-span-2 flex items-center gap-1">Viewing Time <ChevronsUpDown className="size-3.5 text-gray-400" /></div>
            </div>
            <div className="mt-1 overflow-hidden rounded-xl border bg-white">
              {items.map((it, idx) => (
                <div key={idx} className="grid grid-cols-12 items-center gap-2 px-4 py-3 border-b last:border-b-0">
                  <div className="col-span-5">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-md bg-gray-100 overflow-hidden">
                        <Image src={it.img} alt={it.name} width={40} height={40} className="object-cover" />
                      </div>
                      <div>
                        <div className="text-[13px] font-medium">{it.name}</div>
                        <div className="text-[11px] text-gray-500">{it.meta}</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2 text-[13px]">{it.brand}</div>
                  <div className="col-span-2 text-[13px]">{it.sku}</div>
                  <div className="col-span-1 text-[13px]">{it.viewedOn}</div>
                  <div className="col-span-2 text-[13px]">{it.viewingTime}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 text-[12px] text-gray-500">Products: {items.length}</div>
          </div>
        </DialogBody>
        <DialogFooter className="px-6 pb-5">
          <Button className="bg-[#1F244C] hover:bg-[#1b2043] text-white px-6" onClick={onClose}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
