import { toAbsoluteUrl } from '@/lib/helpers'
import { Pencil } from 'lucide-react';
import Image from 'next/image'
import React from 'react'

const UserProfile = () => {
    const isDeadLead = false;

    return (
        <div className="flex justify-between">
            <div className="flex items-center gap-2">
                <Image
                    className="w-12 h-12 rounded-lg object-cover"
                    src={toAbsoluteUrl(`/media/avatars/300-1.png`)}
                    alt="Portrait of Mike Johnson smiling, dark hair and beard, in professional attire"
                    width={40}
                    height={40}
                />
                <div className="">
                    <p className="font-semibold text-sm">Mike Johnson</p>
                    <p className="text-xs text-gray-500">mikej@gmail.com</p>
                    <p className="text-[13px] text-gray-500 mt-0.5">+1 456 987 951</p>
                </div>

            </div>
            {
                isDeadLead 
                ?
                    <div className="text-xs bg-red-600 text-white rounded-full px-2 py-0.5 font-medium h-fit">Dead Lead</div>
                :
                    <div className='w-10 h-10 border rounded-full flex items-center justify-center'>
                        <Pencil size={16} />
                    </div>
            }
        </div>
    )
}

export default UserProfile