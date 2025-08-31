'use client';
import { useChatContext } from '@/components/crm/context/useChatContext';
import Chatbot from '@/components/crm/layout/chatbot';
import { CrmSidebar } from '@/components/crm/layout/sidebar';
import { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
    const { isChatOpen } = useChatContext();


    return (
        <div className="flex bg-gray-50 pt-2">
            <div className='fixed top-[105px] left-0 z-20 '>
                <CrmSidebar />
            </div>
            <main className={`flex-1 px-6 ml-[95px] ${isChatOpen ? 'sm:mr-[400px]' : ''} duration-300 ease-in`}>
                {children}
            </main>

            <div>
                <Chatbot/>
            </div>
        </div>
    );
}