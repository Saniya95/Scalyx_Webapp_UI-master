import { toAbsoluteUrl } from '@/lib/helpers'
import { TrendingUp } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const InterestProduct = () => {
    return (
        <div className=''>
            <div className='flex items-center justify-between text-sm'>
                <h6 className='font-semibold'>Interest Product</h6>
                <div className='text-xs text-green-500 flex items-center gap-1'>
                    <TrendingUp size={12} />
                    <span>Fast Mover</span>
                </div>
            </div>
            <div className='mt-4 bg-gray-50 border shadow-xs flex items-center gap-2 text-sm p-2 rounded-md'>
                <div className='bg-white p-1 rounded-md'>
                    <Image
                    src={toAbsoluteUrl('/media/products/56.jpg')}
                    width={35}
                    height={35}
                    alt='Product'
                    className='rounded-md object-cover'
                    />
                </div>
                <div className='flex flex-col'>
                    <span className='font-semibold'>Memories, Moments</span>
                    <span className='text-[13px] text-gray-500'>Yellow gold, Size: 7, CTW: 2</span>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4 justify-between mt-6 text-sm">
                <div className="flex items-center gap-1">
                    <span className="font-semibold">Product Type:</span>
                    <span className='text-[13px] text-gray-500'>Ring</span>
                </div>
                <div className="flex items-center gap-1">
                    <span className="font-semibold">Average Time to Sell:</span>
                    <span className='text-[13px] text-gray-500'>7 days</span>
                </div>
                <div className="flex items-center gap-1">
                    <span className="font-semibold">Product Price:</span>
                    <span className='text-[13px] text-gray-500'>$2,899.00</span>
                </div>
                <div className="flex items-center gap-1">
                    <span className="font-semibold">Propose Discount:</span>
                    <span className='text-[13px] text-gray-500'>$2,830.00</span>
                </div>
            </div>
        </div>
    )
}

export default InterestProduct