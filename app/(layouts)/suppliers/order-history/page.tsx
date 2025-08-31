"use client";
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronDown, ChevronUp } from 'lucide-react';

type OrderItem = {
  img: string;
  brand: string;
  title: string;
  meta: string;
  sku: string;
  qty: number;
  price: string;
};

type Order = {
  id: string;
  date: string; // dd.mm.yyyy
  items: OrderItem[];
  total: string;
};

export default function OrderHistoryPage() {
  const router = useRouter();
  const params = useSearchParams();
  const empty = params.get('empty') === '1';

  const orders: Order[] = useMemo(
    () =>
      empty
        ? []
        : [
            {
              id: 'po-2024-06-23',
              date: '23.06.2024',
              items: [
                {
                  img: '/media/products/45.png',
                  brand: 'Aurora Gems',
                  title: 'Celestial Crown',
                  meta: 'White Gold, Size: 7, CTW: 12',
                  sku: '234567984',
                  qty: 1,
                  price: '$2,699.00',
                },
                {
                  img: '/media/products/42.png',
                  brand: 'Aurora Gems',
                  title: 'Infinity Cluster',
                  meta: '14k White Gold, 0.75 Ct Cushion Diamond, Halo With 16 Accents, 2.5mm Band',
                  sku: '234567213',
                  qty: 1,
                  price: '$2,299.00',
                },
              ],
              total: '$4,998.00',
            },
            {
              id: 'po-2024-05-15',
              date: '15.05.2024',
              items: [
                {
                  img: '/media/products/44.png',
                  brand: 'Aurora Gems',
                  title: 'Celestial Crown',
                  meta: 'White Gold, Size: 7, CTW: 12',
                  sku: '234567765',
                  qty: 1,
                  price: '$4,299.00',
                },
              ],
              total: '$4,299.00',
            },
          ],
    [empty],
  );

  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => setExpanded((s) => ({ ...s, [id]: !s[id] }));

  return (
    <div className="pb-10">
      <header className="flex items-center gap-2 border-b border-slate-200 py-4">
        <button onClick={() => router.back()} className="text-[13px] hover:underline">← Back</button>
        <h2 className="font-semibold text-base">Order History</h2>
      </header>

      {orders.length === 0 ? (
        <div className="h-[60vh] grid place-items-center text-gray-500 text-[13px]">No Order History</div>
      ) : (
        <div className="mt-4 space-y-6">
          {orders.map((order) => {
            const isOpen = !!expanded[order.id];
            return (
              <section key={order.id} className="bg-transparent">
                <div
                  className="flex items-center justify-between px-4 py-4 rounded-lg border bg-white hover:bg-gray-50 cursor-pointer"
                  onClick={() => toggle(order.id)}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[15px] font-medium">PO {order.date}</span>
                    {isOpen ? (
                      <ChevronUp className="size-4 text-gray-500" />
                    ) : (
                      <ChevronDown className="size-4 text-gray-500" />
                    )}
                  </div>
                  <div className="text-[12px] text-gray-500">Products: {order.items.length}</div>
                </div>

                {isOpen && (
                  <div className="mt-3 rounded-xl border bg-white divide-y">
                    {order.items.map((it, idx) => (
                      <div key={idx} className="px-4 py-3">
                        <div className="grid grid-cols-12 items-center gap-3">
                          <div className="col-span-9">
                            <div className="flex items-start gap-3">
                              <div className="w-[64px] h-[64px] rounded-md bg-gray-100 overflow-hidden">
                                <Image src={it.img} alt={it.title} width={64} height={64} className="object-cover" />
                              </div>
                              <div>
                                <div className="text-[12px] text-gray-500">{it.brand}</div>
                                <div className="text-[14px] font-medium">{it.title}</div>
                                <div className="text-[12px] text-gray-500">{it.meta}</div>
                                <div className="text-[12px] text-gray-600"><span className="font-semibold">SKU:</span> {it.sku}</div>
                              </div>
                            </div>
                          </div>
                          <div className="col-span-1 text-[13px] text-gray-700 text-center">Qty: {it.qty}</div>
                          <div className="col-span-2 text-right text-[15px] font-semibold">{it.price}</div>
                        </div>
                      </div>
                    ))}
                    <div className="px-4 py-4 bg-transparent">
                      <div className="flex items-center justify-between text-[14px] font-medium">
                        <span>Total:</span>
                        <span>{order.total}</span>
                      </div>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
