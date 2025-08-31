import { Card } from "@/components/ui/card";
import {
    KanbanItemHandle,
} from "@/components/ui/kanban";
import { toAbsoluteUrl } from "@/lib/helpers";
import Image from "next/image";
import LeadContactButtons from "../tabsView/leadsTable/LeadContactButtons";

type Lead = {
    id: string;
    name: string;
    avatar?: string;
    status: string;
    probability: number;
    time?: string;
    sku: string;
    product: string;
    productName: string;
    variant: string;
    method: string;
    responsible: string;
    isDead : boolean;
    productImage: string
};

const LeadCard = ({ lead }: { lead: Lead }) => {
    return (
        <KanbanItemHandle>
            <Card className="p-3 shadow-md rounded-xl bg-white border">
                <div className="flex justify-between border-b-2 border-b-slate-200">
                    <div className="flex items-center gap-2 mb-2 ">
                        <img 
                        src={toAbsoluteUrl(`/media/avatars/300-${lead.id}.png`)} 
                        alt={lead.name} 
                        className="w-8 h-8 rounded-full" 
                        />

                        <div>
                            <p className="font-medium text-sm">{lead.name}</p>
                            <p className="text-xs text-gray-400">{'ID139843'}</p>
                        </div>
                    </div>
                    {
                        lead?.status?.length > 0 && (
                            <div>
                                <p className="text-xs text-green-600">{lead.status}</p>
                            </div>
                        )
                    }
                </div>

                <div className="flex justify-between text-xs py-3 border-b-2 border-b-slate-200">
                    <div className="flex items-center gap-1.5">
                        <Image 
                        src={toAbsoluteUrl('/media/app/chatbot/logo.svg')} 
                        alt="Scalyx Intelligence" 
                        width={14} 
                        height={14} 
                        />
                        <span className="font-semibold">Sales Probability</span>
                    </div>
                    <span>{lead.probability}%</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b-2 border-b-slate-200">
                    <LeadContactButtons />
                    <p 
                    className={`
                    text-xs ${lead.isDead ? 'text-red-500' : 'text-gray-500'}
                    `}
                    >
                        {lead.time || ''}
                    </p>
                </div>
                
                <div className="flex items-center justify-between py-2 border-b-2 border-b-slate-200">
                    <p className="text-xs text-gray-500">SKU: {lead.sku}</p>
                    <p className="text-xs text-gray-600">{lead.product}</p>
                </div>
            
                <div className="flex items-center gap-2 py-3 border-b-2 border-b-slate-200 text-xs">
                    <Image 
                    src={toAbsoluteUrl(`/media/products/${lead.productImage}`)} 
                    alt="Scalyx Intelligence" 
                    width={40} 
                    height={40} 
                    className="rounded-md border"
                    />
                    <div>
                        <p className="font-semibold text-[13px]">{lead.productName}</p>
                        <p className="text-gray-500">{lead.variant}</p>
                    </div>
                </div>
                <div className="flex items-center justify-between gap-2 py-3 border-b-2 border-b-slate-200 text-xs">
                    <p className="font-semibold text-xs">Contact Method: </p>
                    <p className="text-xs text-gray-500">{lead.method}</p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-3 pb-1 text-xs">
                    <p className="font-semibold text-xs">Responsible: </p>
                    <p className="text-xs text-gray-500">{lead.responsible}</p>
                </div>


            </Card>
        </KanbanItemHandle>
    );
}


export default LeadCard;