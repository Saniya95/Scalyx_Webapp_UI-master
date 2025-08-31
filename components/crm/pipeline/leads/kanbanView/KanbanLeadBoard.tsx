"use client"

import * as React from "react";
import {
    Kanban,
    KanbanBoard,
    KanbanColumn,
    KanbanColumnContent,
    KanbanItem,
    KanbanOverlay,
} from "@/components/ui/kanban";
import LeadCard from "./LeadCard";
import { EllipsisVertical } from "lucide-react";
import Image from "next/image";
import { toAbsoluteUrl } from "@/lib/helpers";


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
    isDead: boolean;
    productImage: string
};

const initialData: Record<string, Lead[]> = {
    New: [
        {
            id: "1",
            name: "Mike Johnson",
            avatar: "/avatars/mike.png",
            status: "New",
            probability: 50,
            time: "12h 34m",
            sku: "284374838",
            product: "Website Product",
            productName: "Memories, Moments ",
            variant: "Yellow Gold, Size: 7, CTW: 2",
            method: "Email, SMS, Chatbot",
            responsible: "Andy Cooper",
            isDead: false,
            productImage: '56.jpg'
        },
        {
            id: "2",
            name: "Jerome Bell",
            avatar: "/avatars/jerome.png",
            status: "",
            probability: 50,
            time: "3h 12m",
            sku: "234567984",
            product: "Store Product",
            productName: "Celestial Crown",
            variant: "White Gold, Size: 8, CTW: 1",
            method: "Email, SMS, Chatbot",
            responsible: "Andy Cooper",
            isDead: false,
            productImage: '40.png'
        },
    ],
    Contact: [
        {
            id: "3",
            name: "Cameron Williamson",
            avatar: "",
            status: "",
            probability: 0,
            time: "−43h 03m",
            sku: "173648942",
            product: "Website Product",
            productName: "Celestial Crown",
            variant: "White Gold, Size: 8, CTW: 1",
            method: "Email, SMS, Chatbot",
            responsible: "Andy Cooper",
            isDead: true,
            productImage: '41.png'
        },
    ],
    Proposal: [
        {
            id: "4",
            name: "Kathryn Murphy",
            avatar: "/avatars/kathryn.png",
            status: "",
            probability: 50,
            time: "8h 12m",
            sku: "284736575",
            product: "Website Product",
            productName: "Eternal Spark",
            variant: "White Gold, Size: 8, CTW: 1",
            method: "Email, SMS, Chatbot",
            responsible: "Andy Cooper",
            isDead: false,
            productImage: '42.png'
        },
        {
            id: "5",
            name: "Devon Lane",
            avatar: "/avatars/devon.png",
            status: "",
            probability: 50,
            time: "11h 56m",
            sku: "837465743",
            product: "Store Product",
            productName: "Eternal Spark",
            variant: "Silver Gold, Size: 8",
            method: "Email, SMS, Chatbot",
            responsible: "Andy Cooper",
            isDead: false,
            productImage: '40.png'
        },
    ],
    Negotiation: [
        {
            id: "6",
            name: "Arlene McCoy",
            avatar: "/avatars/arlene.png",
            status: "",
            probability: 50,
            sku: "234567984",
            product: "Website Product",
            productName: "Memories, Moments",
            variant: 'Yellow Gold, Size: 7, CTW: 2',
            method: "Email, SMS, Chatbot",
            responsible: "Andy Cooper",
            isDead: false,
            productImage: '56.jpg'
        },
    ],
};

export default function KanbanLeadBoard() {
    const [columns, setColumns] = React.useState(initialData);

    const handleShiftColumn = (col: string) => {
        const keys = Object.keys(columns);
        const index = keys.indexOf(col);

        if (index === -1 || index === keys.length - 1) return;

        const newKeys = [...keys];
        const temp = newKeys[index];
        newKeys[index] = newKeys[index + 1];
        newKeys[index + 1] = temp;

        const newCols: Record<string, Lead[]> = {};
        newKeys.forEach((k) => {
            newCols[k] = columns[k];
        });

        setColumns(newCols);
    };

    return (
        <Kanban
            value={columns}
            onValueChange={setColumns}
            getItemValue={(item: Lead) => item.id}
        >
            <KanbanBoard className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                {Object.keys(columns).map((col) => (
                    <KanbanColumn key={col} value={col} className="bg-blue-100 rounded-lg p-3">
                        {/* Column header */}
                        <div className="flex justify-between items-center mb-3">
                            <h2 className="font-semibold text-blue-800">{col}</h2>
                            <div className="flex items-center gap-2">
                                <button
                                    className="cursor-pointer"
                                    onClick={() => handleShiftColumn(col)}
                                >
                                    <Image
                                        src={toAbsoluteUrl('/media/app/crm/reverse.svg')}
                                        alt="Shift Column"
                                        width={25}
                                        height={25}
                                    />
                                </button>
                                <EllipsisVertical size={20} />
                            </div>
                        </div>

                        {/* Column content */}
                        <KanbanColumnContent value={col}>
                            {columns[col].map((item) => (
                                <KanbanItem key={item.id} value={item.id}>
                                    <LeadCard lead={item} />
                                </KanbanItem>
                            ))}
                        </KanbanColumnContent>
                    </KanbanColumn>
                ))}
            </KanbanBoard>

            {/* Drag Overlay */}
            <KanbanOverlay>
                {({ value, variant }) => {
                    if (variant === "item") {
                        const lead = Object.values(columns).flat().find((l) => l.id === value);
                        return lead ? <LeadCard lead={lead} /> : null;
                    }
                    return null;
                }}
            </KanbanOverlay>
        </Kanban>
    );
}


