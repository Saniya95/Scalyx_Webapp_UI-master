import { toAbsoluteUrl } from '@/lib/helpers'
import Image from 'next/image'
import React from 'react'
import { useChatContext } from '../../context/useChatContext'

const ChatToggleButton = () => {
    const { openChat } = useChatContext();

    return (
        <div>
            <button 
            className="fixed bottom-4 right-4 p-4 rounded-full bg-white border border-blue-500 cursor-pointer"
            onClick={openChat}
            >
                <Image
                src={toAbsoluteUrl('/media/app/chatbot/logo.svg')} 
                alt="Refresh" 
                width={25} 
                height={25} 
                />
            </button>
        </div>
    )
}

export default ChatToggleButton