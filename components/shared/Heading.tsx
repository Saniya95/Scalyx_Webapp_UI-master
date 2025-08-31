"use client"
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React from 'react'

interface HeadingProps {
    title : string 
    showBackBtn?: boolean 
    onBack?: () => void 
}

const Heading = ({ title , showBackBtn = true , onBack } : HeadingProps) => {
    const router = useRouter();

    return (
        <div className='flex items-center gap-2'>
            {
                showBackBtn && (
                    <button
                        onClick={() => onBack ? onBack() : router.back()}
                        className='cursor-pointer'
                    >
                        <ArrowLeft size={16} />
                    </button>
                )
            }
            <h2 className='font-semibold text-base'>
                {title}
            </h2>
        </div>
    )
}

export default Heading