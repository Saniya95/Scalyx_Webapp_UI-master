import { toAbsoluteUrl } from '@/lib/helpers'
import Image from 'next/image'
import React, { useState } from 'react'
import SuggestedProductsDialog from '../dialogs/suggestedProducts'

const products = [
    {
        title: "Eternal Sparks",
        description: "White Gold, Size: 7, CTS: 3",
        price: "$2,899.00",
        image: 40,
    },
    {
        title: "Infinity Cluster",
        description: "White Gold, Size: 7, CTS: 1",
        price: "$2,529.00",
        image: 41,
    },
    {
        title: "Radiance Eternity",
        description: "White Gold, Size: 7, CTS: 2",
        price: "$3,499.00",
        image: 42,
    },
]


const SuggestedProducts = () => {
    const [open , setOpen] = useState<boolean>(false);
    
    const onClose = () => {
        setOpen(false);
    }

    return (
        <>
            <div className='flex items-center justify-between text-sm'>
                <h4 className="font-semibold">AI Suggested Products</h4>
                <button 
                onClick={() => setOpen(true)}
                className='underline cursor-pointer'
                >
                    See All
                </button>
            </div>
            <div className='flex flex-col gap-2 mt-4'>
                {
                    products?.map((item, idx) => (
                        <div key={idx} className='flex items-center justify-between bg-white border hover:scale-[1.01] duration-200 ease-in-out text-sm p-2 rounded-md cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <div className='bg-white p-1 rounded-md'>
                                    <Image
                                        src={toAbsoluteUrl(`/media/products/${item.image}.png`)}
                                        width={40}
                                        height={40}
                                        alt={item.title}
                                        className='rounded-md object-cover'
                                    />
                                </div>
                                <div className='flex flex-col'>
                                    <span className='font-semibold'>
                                        {item.title}
                                    </span>
                                    <span className='text-[13px] text-gray-500'>
                                        {item.description}
                                    </span>
                                </div>
                            </div>
                            <p className='font-semibold'>
                                {item.price}
                            </p>
                        </div>
                    ))
                }
            </div>
            <SuggestedProductsDialog 
            open={open}
            onClose={onClose}
            />
        </>
    )
}

export default SuggestedProducts