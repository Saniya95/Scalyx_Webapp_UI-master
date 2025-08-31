import { toAbsoluteUrl } from '@/lib/helpers'
import Image from 'next/image'
import React from 'react'

interface ContactMethodProps {
    title : string 
    icon: string 
    count?: number 
    onClick?: () => void
}

const ContactItem = ({ icon , title , count = 0 , onClick } : ContactMethodProps) => {
    return (
        <button 
        className="relative w-8 h-8 border rounded-full border-black flex items-center justify-center hover:scale-[1.1] duration-100 ease-in-out cursor-pointer" 
        title={title}
        onClick={() => onClick ? onClick() : ''}
        >
            {
                count > 0 && (
                    <div className='absolute -top-2 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-xs'>
                        {count}
                    </div>
                )
            }
            <Image
            src={toAbsoluteUrl(`/media/socials/${icon}.svg`)}
            width={16}
            height={16}
            alt={title}
            />
        </button>
    )
}

export default ContactItem
