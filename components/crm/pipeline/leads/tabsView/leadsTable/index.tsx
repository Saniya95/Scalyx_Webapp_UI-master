"use client";

import Image from "next/image";
import {
    ChevronDown,
    ChevronUp,
} from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import ActionDropdown from "./ActionDropDown";
import LeadDetailsDialog from "../../leadDetailsDialog";
import { toAbsoluteUrl } from "@/lib/helpers";
import LeadContactButtons from "./LeadContactButtons";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ILead } from "@/types";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface LeadTableProps {
    leads: ILead[]
}

export default function LeadsTable({ leads }: LeadTableProps) {
    const router = useRouter()
    const [showLeadDialog, setShowLeadDialog] = useState<boolean>(false);

    const getInitials = (name: string) => {
        const parts = name.trim().split(" ");
        const first = parts[0]?.[0] || "";
        const last = parts[parts.length - 1]?.[0] || "";
        return (first + last).toUpperCase();
    };

    const onRowClick = (lead: ILead) => {
        if (lead.status === 'dead') {
            setShowLeadDialog(true)
        } else {
            router.push(`/crm/pipeline/${lead.id}`)
        }
    }

    return (
        <div className=" rounded-lg">
            <div className="overflow-x-auto !min-w-[800px]">
                <Table className="!min-w-[800px] text-sm text-gray-700">
                    <TableHeader className="">
                        <TableRow >
                            <TableHead className="px-4 py-3 text-left font-medium ">
                                <div className="flex items-center gap-1.5">
                                    <span>Lead</span>
                                    <div className="flex flex-col">
                                        <ChevronUp size={15} className="cursor-pointer" />
                                        <ChevronDown size={15} className="-mt-1.5 cursor-pointer" />
                                    </div>
                                </div>
                            </TableHead>
                            <TableHead className="px-4 py-3 text-left font-medium ">
                                <div className="flex items-center gap-1.5">
                                    <span>Category / Product</span>
                                    <div className="flex flex-col">
                                        <ChevronUp size={15} className="cursor-pointer" />
                                        <ChevronDown size={15} className="-mt-1.5 cursor-pointer" />
                                    </div>
                                </div>

                            </TableHead>
                            <TableHead className="px-4 py-3 text-left font-medium ">
                                <div className="flex items-center gap-1.5">
                                    <span>Sales Probability</span>
                                    <div className="flex flex-col">
                                        <ChevronUp size={15} className="cursor-pointer" />
                                        <ChevronDown size={15} className="-mt-1.5 cursor-pointer" />
                                    </div>
                                </div>

                            </TableHead>
                            <TableHead className="px-4 py-3 text-left font-medium ">
                                <div className="flex items-center gap-1.5">
                                    <span>Time Waiting</span>
                                    <div className="flex flex-col">
                                        <ChevronUp size={15} className="cursor-pointer" />
                                        <ChevronDown size={15} className="-mt-1.5 cursor-pointer" />
                                    </div>
                                </div>

                            </TableHead>
                            <TableHead className="px-4 py-3 text-left font-medium ">
                                <div className="flex items-center gap-1.5">
                                    <span>Responsible</span>
                                    <div className="flex flex-col">
                                        <ChevronUp size={15} className="cursor-pointer" />
                                        <ChevronDown size={15} className="-mt-1.5 cursor-pointer" />
                                    </div>
                                </div>

                            </TableHead>
                            <TableHead className="px-4 py-3 text-left font-medium"></TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody className="">
                        {leads.map((lead, index) => (
                            <TableRow 
                            key={index}
                            className={`border-none rounded-lg ${index % 2 === 0 ? 'bg-gray-50' : ''}`}
                            onClick={() => onRowClick(lead)}
                            >
                                {/* Lead */}
                                <TableCell className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        {
                                            lead?.avatar
                                                ?
                                                <Image
                                                    src={toAbsoluteUrl(`/media/avatars/300-${lead.avatar}.png`)}
                                                    alt={lead.name}
                                                    width={50}
                                                    height={50}
                                                    className="rounded-md"
                                                />
                                                :
                                                <div className="w-[50px] h-[50px] flex items-center justify-center rounded-md bg-gray-100 text-gray-700 font-semibold">
                                                    {getInitials(lead.name)}
                                                </div>
                                        }
                                        <div>
                                            <div className="font-medium">{lead.name}</div>
                                            <div className="text-xs text-gray-500">{lead.id}</div>
                                        </div>
                                    </div>

                                </TableCell>

                                <TableCell className="px-4 py-3">
                                    <div className="text-sm flex items-center gap-1">

                                        {/* <ProductInfoTooltip /> */}
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <span className="hover:underline cursor-pointer">{lead.category}</span>
                                            </TooltipTrigger>
                                            <TooltipContent
                                                side="bottom"
                                                align="start"
                                                className="bg-[#22223BE5] max-w-[300px] p-3 leading-[1.5]">
                                                <p>{lead.description}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </div>
                                    <div className="text-xs text-gray-500">{lead.priceRange}</div>
                                </TableCell>

                                <TableCell className="px-4 py-3">{lead.probability}%</TableCell>

                                <TableCell
                                    className={`px-4 py-3 ${lead.status === "dead" ? "text-red-500 font-medium" : ""
                                        }`}
                                >
                                    <div className="flex items-center gap-2 ">
                                        <p className="w-2 h-2 rounded-full bg-red-400">
                                        </p>
                                        <span>
                                            {lead.waiting}
                                        </span>
                                    </div>
                                </TableCell>

                                <TableCell className="px-4 py-3">{lead.responsible}</TableCell>

                                <TableCell className="px-4 py-3 text-right">
                                    {lead.status === "dead" ? (
                                        <div className="flex items-end justify-end">
                                            <div className="bg-white text-red-600 border border-red-500 px-10 py-1.5 rounded-full w-fit">
                                                Dead Lead
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-end gap-6">
                                            <LeadContactButtons />
                                            <div onClick={e => e.stopPropagation()}>
                                                <ActionDropdown />
                                            </div>
                                        </div>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <LeadDetailsDialog
                open={showLeadDialog}
                setOpen={setShowLeadDialog}
            />
        </div>
    );
}
