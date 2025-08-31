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
import { toAbsoluteUrl } from "@/lib/helpers";
import ActionDropdown from "./ActionDropDown";

type Lead = {
    id: string;
    name: string;
    avatar: string;
    product: string;
    productImage: string;
    date: string;
    contactMethod: string;
    description: string
};

const leads: Lead[] = [
    {
        id: "ID500001",
        name: "Mike Johnson",
        avatar: "1",
        product: "Memories, Moments",
        productImage: "56.jpg",
        date: "2025-08-20",
        contactMethod: "Call",
        description: "White gold, Size: 7, CTW: 2"
    },
    {
        id: "ID500002",
        name: "Dianne Russell",
        avatar: "10",
        product: "Celestial Crown",
        productImage: "41.png",
        date: "2025-08-20",
        contactMethod: "Email",
        description: "White gold, Size: 8, CTW: 1"
    },
    {
        id: "ID500003",
        name: "Cameron Williamson",
        avatar: "3",
        product: "Celestial Crown",
        productImage: "42.png",
        date: "2025-08-20",
        contactMethod: "Whatsapp",
        description: "White gold, Size: 8, CTW: 1"
    },
    {
        id: "ID500004",
        name: "Arlene McCoy",
        avatar: "5",
        product: "Memories, Moments",
        productImage: "56.jpg",
        date: "2025-08-20",
        contactMethod: "SMS",
        description: "White gold, Size: 7, CTW: 1"
    },
    {
        id: "ID500005",
        name: "Guy Hawkins",
        avatar: "4",
        product: "Memories, Moments",
        productImage: "56.jpg",
        date: "2025-08-20",
        contactMethod: "Call",
        description: "White gold, Size: 8, CTW: 1"
    }
];

export default function DeadLeadsTable() {
    return (
        <div className="overflow-x-auto !min-w-[800px]">
            <Table className="!min-w-[800px] text-sm text-gray-700">
                <TableHeader className="">
                    <TableRow >
                        <TableHead className="px-4 py-3 text-left font-medium ">
                            <div className="flex items-center gap-1.5">
                                <span>Name / ID</span>
                                <div className="flex flex-col">
                                    <ChevronUp size={15} className="cursor-pointer" />
                                    <ChevronDown size={15} className="-mt-1.5 cursor-pointer" />
                                </div>
                            </div>
                        </TableHead>
                        <TableHead className="px-4 py-3 text-left font-medium ">
                            <div className="flex items-center gap-1.5">
                                <span>Product</span>
                                <div className="flex flex-col">
                                    <ChevronUp size={15} className="cursor-pointer" />
                                    <ChevronDown size={15} className="-mt-1.5 cursor-pointer" />
                                </div>
                            </div>

                        </TableHead>
                        <TableHead className="px-4 py-3 text-left font-medium ">
                            <div className="flex items-center gap-1.5">
                                <span>Date</span>
                                <div className="flex flex-col">
                                    <ChevronUp size={15} className="cursor-pointer" />
                                    <ChevronDown size={15} className="-mt-1.5 cursor-pointer" />
                                </div>
                            </div>

                        </TableHead>
                        <TableHead className="px-4 py-3 text-left font-medium ">
                            <div className="flex items-center gap-1.5">
                                <span>Contact Method</span>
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
                        <TableRow className={`border-none rounded-lg ${index % 2 === 0 ? 'bg-gray-50' : ''}`} key={index}>
                            <TableCell className="px-4 py-3">
                                <div className="flex items-center gap-3">
                                    <Image
                                        src={toAbsoluteUrl(`/media/avatars/300-${lead.avatar}.png`)}
                                        alt={lead.name}
                                        width={40}
                                        height={40}
                                        className="rounded-full"
                                    />
                                    <div>
                                        <div className="font-medium text-[15px]">{lead.name}</div>
                                        <div className="text-xs text-gray-500">{lead.id}</div>
                                    </div>
                                </div>

                            </TableCell>

                            <TableCell className="px-4 py-3">
                                <div className="flex items-center gap-3">
                                    <Image
                                        src={toAbsoluteUrl(`/media/products/${lead.productImage}`)}
                                        alt={lead.name}
                                        width={50}
                                        height={50}
                                        className="rounded-md bg-gray-50 border"
                                    />
                                    <div>
                                        <div className="font-medium text-[15px]">{lead.product}</div>
                                        <div className="text-xs text-gray-500">{lead.description}</div>
                                    </div>
                                </div>
                            </TableCell>

                            <TableCell >{lead.date}</TableCell>

                            <TableCell>
                                {lead.contactMethod}
                            </TableCell>


                            <TableCell className="px-4 py-3 text-right">
                                <ActionDropdown />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
