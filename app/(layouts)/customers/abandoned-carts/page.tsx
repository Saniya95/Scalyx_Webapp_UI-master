"use client";
import Image from 'next/image';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import IntelligencePanel from '@/customers/components/shared/IntelligencePanel';
import { useRouter } from 'next/navigation';

type CartItem = {
  img: string;
  brand: string;
  title: string;
  meta: string;
  sku: string;
  qty: number;
  price: string;
};

type Cart = {
  id: string;
  date: string; // dd.mm.yyyy
  items: CartItem[];
  total: string;
};

export default function AbandonedCartsPage() {
  const router = useRouter();

  // Reuse some of the Order History mock data here
  const carts: Cart[] = [
    {
      id: 'c-2024-06-23',
      date: '23.06.2024',
      items: [
        {
          img: '/media/products/45.png',
          brand: 'Famous Brand',
          title: 'Celestial Crown',
          meta: 'White Gold, Size: 7, CTW: 12',
          sku: '234567984',
          qty: 1,
          price: '$2,699.00',
        },
        {
          img: '/media/products/42.png',
          brand: 'Famous Brand',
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
      id: 'c-2024-05-15',
      date: '15.05.2024',
      items: [
        {
          img: '/media/products/44.png',
          brand: 'Famous Brand',
          title: 'Celestial Crown',
          meta: 'White Gold, Size: 7, CTW: 12',
          sku: '234567765',
          qty: 1,
          price: '$4,299.00',
        },
      ],
      total: '$4,299.00',
    },
  ];

  return (
    <div className='pb-10'>
      <header className='flex items-center justify-between border-b border-slate-200 py-3'>
        <div className='flex items-center gap-3'>
          <button onClick={() => router.back()} className='text-[13px] text-gray-600 hover:text-gray-900'>← Back</button>
          <h2 className='font-semibold text-[15px]'>Abandoned Carts</h2>
        </div>
        <div className='text-[12px] text-gray-500'>Customer: Aaron Anderson</div>
      </header>

      <div className='mt-4 grid grid-cols-12 gap-6'>
        <div className='col-span-12 xl:col-span-8'>
          <Accordion type='single' collapsible className='space-y-3'>
            {carts.map((cart) => (
              <AccordionItem key={cart.id} value={cart.id} className='border rounded-lg bg-white'>
                <AccordionTrigger className='px-4 py-2.5 text-[12px] font-medium'>Abandoned Cart • {cart.date}</AccordionTrigger>
                <AccordionContent className='px-4 pb-3'>
                  <div className='mt-1 rounded-xl border bg-white divide-y'>
                    {cart.items.map((it, idx) => (
                      <div key={idx} className='px-4 py-3'>
                        <div className='grid grid-cols-12 items-center gap-3'>
                          <div className='col-span-9'>
                            <div className='flex items-start gap-3'>
                              <div className='w-[64px] h-[64px] rounded-md bg-gray-100 overflow-hidden'>
                                <Image src={it.img} alt={it.title} width={64} height={64} className='object-cover' />
                              </div>
                              <div>
                                <div className='text-[12px] text-gray-500'>{it.brand}</div>
                                <div className='text-[14px] font-medium'>{it.title}</div>
                                <div className='text-[12px] text-gray-500'>{it.meta}</div>
                                <div className='text-[12px] text-gray-600'><span className='font-semibold'>SKU:</span> {it.sku}</div>
                              </div>
                            </div>
                          </div>
                          <div className='col-span-1 text-[13px] text-gray-700 text-center'>Qty: {it.qty}</div>
                          <div className='col-span-2 text-right text-[15px] font-semibold'>{it.price}</div>
                        </div>
                      </div>
                    ))}
                    <div className='px-4 py-4 bg-transparent'>
                      <div className='flex items-center justify-between text-[14px] font-medium'>
                        <span>Total:</span>
                        <span>{cart.total}</span>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>

      <IntelligencePanel />
    </div>
  );
}
