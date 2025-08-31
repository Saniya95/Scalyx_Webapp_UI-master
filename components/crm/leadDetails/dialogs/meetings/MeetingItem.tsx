import { Building2, Copy, Link as LinkIcon, Pencil, Video, X } from 'lucide-react'
import Image from 'next/image'
import React, { useState } from 'react'
import { Meeting } from '.'
import { toAbsoluteUrl } from '@/lib/helpers'
import Link from 'next/link'
import DeleteAlertDialog from './DeleteAlertDialog'
import SuggestedProductsDialog from '../suggestedProducts'

interface MeetingItemProps {
    meeting: Meeting;
    onEdit: () => void 
}

const MeetingItem = ({ meeting , onEdit }: MeetingItemProps) => {
    const [showLikedProducts , setShowLikedProducts] = useState(false);

    return (
        <div className="bg-white p-3 text-sm rounded-lg border">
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
                <div className="flex items-center">
                    <button
                        className="text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 rounded-lg p-1.5 focus:outline-none cursor-pointer"
                        aria-label="Close dialog"
                        onClick={onEdit}
                    >
                        <Pencil className="w-4 h-4" />
                    </button>
                    <DeleteAlertDialog 
                    trigger={
                        <button
                        className="text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 rounded-lg p-1.5 focus:outline-none cursor-pointer"
                        aria-label="Close dialog"
                        onClick={() => ''}
                        >
                            <X className="w-5 h-5" />
                        </button>
                    }
                    />
                </div>
            </div>
            <div className='flex items-center justify-between py-4'>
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
                {
                    meeting.status === 'active'
                        ?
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
                        :
                        <p className='text-gray-700'>
                            {meeting.status}
                        </p>
                }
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