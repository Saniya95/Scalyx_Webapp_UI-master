import { Building2, Copy, Link as LinkIcon, Video } from 'lucide-react'
import Image from 'next/image'
import React, { useState } from 'react'
import { Meeting } from '.'
import { toAbsoluteUrl } from '@/lib/helpers'
import Link from 'next/link'
import SuggestedProductsDialog from '@/components/crm/leadDetails/dialogs/suggestedProducts'

interface MeetingItemProps {
    meeting: Meeting;
}

const MeetingItem = ({ meeting }: MeetingItemProps) => {
    const [showLikedProducts , setShowLikedProducts] = useState(false);

    return (
        <div className="">
            <div className='flex items-center justify-between border-b pb-2'>
                <div className='flex items-center gap-8'>
                    <div className='flex items-center gap-1.5'>
                        {
                            meeting.type === 'Video Call'
                            ?
                                <Video size={16} />
                            : 
                                <Building2 size={16} />
                        }
                        <span>{meeting.type}</span>
                    </div>
                    <div className="text-sm space-x-1.5">
                        <span className="font-medium">Date:</span>
                        <span className="text-gray-700">
                            {meeting.date}
                        </span>
                    </div>
                    <div className="text-sm space-x-1.5">
                        <span className="font-medium">Time:</span>
                        <span className="text-gray-700">
                            {meeting.time}
                        </span>
                    </div>
                </div>
            </div>
            <div className='flex items-center justify-between py-4'>
                <div className='flex items-center gap-3'>
                    <div className="flex items-center gap-2">
                        <Image
                            className="w-10 h-10 rounded-full object-cover"
                            src={toAbsoluteUrl(meeting.user.image)}
                            alt="Mike Johnson"
                            width={40}
                            height={40}
                        />
                        <div className="">
                            <p className="font-semibold text-sm">Mike Johnson</p>
                            <p className="text-xs text-gray-500">
                                ID129458
                            </p>
                        </div>

                    </div>
                    <div
                    className={`
                        capitalize px-2.5 py-1.5 text-xs rounded-lg border 
                        ${
                            meeting.status === 'accepted'
                            ?
                                'border-green-500 text-green-500'
                            :
                            meeting.status === 'declined'
                            ?
                                'border-red-500 text-red-500'
                            :
                            meeting.status === 'maybe'
                            ?
                                'border-yellow-500 text-yellow-500'
                            :
                                ''
                        }   
                    `}
                    >
                        {meeting.status}
                    </div>
                </div>
                <div className='flex itesm-center gap-3'>
                    <Link
                        href={meeting.link}
                        className='flex items-center gap-1 text-blue-600'
                        target='_blank'
                    >
                        <LinkIcon size={14} />
                        <span>Link to Join meeting</span>
                    </Link>
                    <button>
                        <Copy size={14} />
                    </button>
                </div>
            </div>

            <div className='mt-2'>
                <div className='flex items-center justify-between'>
                    <h6 className='font-medium'>Liked Products</h6>
                    <button 
                    className='cursor-pointer underline'
                    onClick={() => setShowLikedProducts(true)}
                    >
                        See All
                    </button>
                </div>
                <div className='overflow-x-auto flex items-center gap-4 mt-2'
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                    {
                        meeting.products.map((item,index) => (
                            <div className=' bg-white border shadow-xs flex items-center gap-2 text-sm p-2 rounded-md shrink-0' key={index}>
                                <div className='bg-gray-50 p-1 rounded-md'>
                                    <Image
                                        src={toAbsoluteUrl(item.image)}
                                        width={40}
                                        height={40}
                                        alt='Product'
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
                                    <p className='text-[13px] text-gray-500 space-x-1.5'>
                                        <span className='font-medium text-black'>Brand:</span>
                                        <span>{item.brand}</span>
                                    </p>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
            
            <SuggestedProductsDialog
            open={showLikedProducts}
            onClose={() => setShowLikedProducts(false)}
            title='Liked Products'
            />
        </div>
    )
}

export default MeetingItem