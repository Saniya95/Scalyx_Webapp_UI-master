import React from 'react'
import InterestProduct from './InterestProduct'
import CommunicationSummary from './CommunicationSummary'
import ChatbotUploads from './ChatbotUploads'
import SuggestedProducts from './SuggestedProducts'
import { useLeadDetailsContext } from '../../context/useLeadDetailsContext'


const LeadRightInfo = () => {
    const { editMode } = useLeadDetailsContext();
    
    return (
        <div className='bg-white rounded-lg p-4 border'>
            <div className="flex items-center gap-1 border-b pb-3">
                <span className="font-semibold text-sm">Last Communication:</span>
                <span className="text-xs text-gray-500">29.12.2024</span>
            </div>
            <div className='border-b py-4'>
                <InterestProduct editMode={editMode} />
            </div>
            <div className='mt-4'>
                <SuggestedProducts />
            </div>
            <div className='mt-4'>
                <CommunicationSummary />
            </div>
            <div className="mt-4">
                <ChatbotUploads />
            </div>
        </div>
    )
}

export default LeadRightInfo