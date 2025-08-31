import { toAbsoluteUrl } from '@/lib/helpers'
import React from 'react'

const ChatbotUploads = () => {
    return (
        <>
            <div className='flex items-center justify-between text-sm'>
                <h4 className="font-semibold">Chatbot Uploads</h4>
                <p className='underline'>See All</p>
            </div>
            <div className="grid grid-cols-4 gap-3 mt-4">
                {[36, 37, 38, 39].map((i) => (
                    <div
                    key={i}
                    >
                        <img
                        src={toAbsoluteUrl(`/media/products/${i}.jpg`)}
                        alt={`Jewelry upload item ${i}, silver ring design with ornate details on a white background`}
                        className="object-cover w-full h-full rounded-lg hover:scale-[1.05] duration-200 ease-in-out"
                        />
                    </div>
                ))}
            </div>
        </>
    )
}

export default ChatbotUploads