"use client"
import React, { useState } from 'react'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { MessageSquareShare, Minus, Plus } from 'lucide-react'

const accordionData = [
    {
        id: "1",
        title: "SMS",
        date: '29.12.2024',
        bullets: [
            "SMS received on 15th July",
            "Customer asked about product details",
            "Quick response time noted",
            "Interest in discount offers",
        ],
        score: "20%",
        description:
            "The customer showed minor engagement through SMS but did not follow up actively. This indicates a low intent level and requires nurturing through further communication.",
    },
    {
        id: "2",
        title: "In Store Conversation",
        date: '27.12.2024',
        bullets: [
            "Conversation on 20th July",
            "Customer tested product physically",
            "Asked about warranty and features",
            "Showed interest in premium version",
        ],
        score: "50%",
        description:
            "In-person interactions show stronger intent compared to SMS. The customer invested time in exploring features and benefits, suggesting moderate buying intent.",
    },
    {
        id: "3",
        title: "Call",
        date: '23.12.2024',
        bullets: [
            "Call made on 25th July",
            "Customer requested price breakdown",
            "Asked about installment plans",
            "Showed concern about delivery time",
        ],
        status: 'dropped',
        score: "20%",
        description:
            "Interest has dropped by 5% due to the negative tone or lack of engagement in the response. It appears the potential buyer is less interested or hesitant at this point. Consider following up with more targeted information or addressing concerns to re-engage",
    },
    {
        id: "4",
        title: "Email",
        date: '21.12.2024',
        bullets: [
            "Email sent on 30th July",
            "Requested quotation in writing",
            "Asked for official brochure",
            "Followed up with additional questions",
        ],
        score: "90%",
        description:"",
    },
    {
        id: "5",
        title: "Email",
        date: '16.12.2024',
        bullets: [
            "Email sent on 30th July",
            "Requested quotation in writing",
            "Asked for official brochure",
            "Followed up with additional questions",
        ],
        score: "90%",
        status:'dropped',
        description:
            "Email communication with requests for official documents shows very high intent. The customer is in the decision-making phase and is likely close to purchasing.",
    },
]

const CommunicationSummary = () => {
    const [openItem , setOpenItem] = useState<string>('')

    return (
        <div>
            <h2 className='font-semibold text-sm'>Communication Summary</h2>
            <Accordion 
            type="single" 
            collapsible 
            className="w-full mt-4 mx-auto flex flex-col gap-3" 
            showIndicator={false}
            onValueChange={e => setOpenItem(e)}
            >
                {accordionData.map((item,idx) => (
                    <AccordionItem 
                    key={idx} 
                    value={item.id} 
                    className='border-none border shadow-sm rounded-lg'
                    >
                        <AccordionTrigger className='bg-gray-50 rounded-t-lg px-4'>
                            <h6 className='text-sm flex items-center gap-1 text-[13px]'>
                                <span>{item.title} - </span>
                                <span className=' text-gray-500'>{item.date}</span>
                            </h6>
                            <div className='flex items-center gap-3 text-gray-500'>
                                <div onClick={(e) => {
                                    e.stopPropagation();
                                }}
                                >
                                    <MessageSquareShare size={18} />
                                </div>
                                {
                                    openItem === item.id 
                                    ?
                                        <Minus size={18} />
                                    :
                                        <Plus size={18} />
                                }
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className='p-2'>
                            <ul className="list-disc list-inside space-y-1 text-[13px] txt-gray-500">
                                {item.bullets.map((bullet, idx) => (
                                    <li key={idx}>{bullet}</li>
                                ))}
                            </ul>
                            <div className='flex items-center gap-2 mt-4'>
                                <h4 className={`font-semibold `}>Interest Score: </h4>
                                <span className={`${item?.status === 'dropped' ? 'text-red-500' : '' }`}>
                                    {item.score}
                                </span>
                            </div>
                            <p className="text-[13px] text-muted-foreground mt-2">{item.description}</p>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    )
}

export default CommunicationSummary;