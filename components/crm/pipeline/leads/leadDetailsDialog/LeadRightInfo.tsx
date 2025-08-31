import React from 'react'
import InterestProduct from './InterestProduct'
import ChatbotUploads from './ChatbotUploads'
import SuggestedProducts from './SuggestedProducts'
import CommunicationSummary from './CommunicationSummary'

const LeadRightInfo = () => {
    return (
        <div className="flex flex-col bg-white border rounded-lg w-full p-3">
            <div className="flex items-center gap-1 border-b pb-3">
                <span className="font-semibold text-sm">Last Communication:</span>
                <span className="text-xs text-gray-500">29.12.2024</span>
            </div>
            <div className='border-b py-4'>
                <InterestProduct />
            </div>
            <div className='mt-4'>
                <CommunicationSummary />
            </div>
            <div className="mt-4">
                <ChatbotUploads />
            </div>
            <div className='mt-4'>
                <SuggestedProducts />
            </div>
        </div>
    )
}

export default LeadRightInfo