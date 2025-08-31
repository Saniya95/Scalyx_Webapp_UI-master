"use client";

import {
    Dialog,
    DialogBody,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import MeetingItem from "./MeetingItem";

export interface Product {
    id: number;
    image: string;
    title: string;
    description: string;
    brand: string;
}

export interface User {
    name: string;
    id: string;
    image: string;
}

export interface Meeting {
    type: string;
    date: string;
    time: string;
    user: User;
    products: Product[];
    status: string;
    link: string;
}

interface MeetingsDialogProps {
    open: boolean;
    onClose: () => void;
    onAddNew: () => void;
    onEdit: () => void;

}

const products: Product[] = [
    {
        id: 1,
        image: "/media/products/56.jpg",
        title: "Memories, Moments",
        description: "Ring, 14K Yellow Gold, 5.4g, Diamond, CTW: 2",
        brand: "Famous brand",
    },
    {
        id: 2,
        image: "/media/products/41.png",
        title: "Eternal Spark",
        description: "Ring, 14K Yellow Gold, 5.4g, Diamond, CTW: 2",
        brand: "Famous brand",
    },
    {
        id: 3,
        image: "/media/products/42.png",
        title: "Infinity Cluster",
        description: "Ring, 14K Yellow Gold, 5.4g, Diamond, CTW: 2",
        brand: "Famous brand",
    },
];

const meetings: Meeting[] = [
    {
        type: "Video Call",
        date: "Wednesday, February 19, 2025",
        time: "10:00 AM (GMT-6)",
        user: {
            name: "Mike Johnson",
            id: "ID129458",
            image: "/media/avatars/300-1.png",
        },
        products,
        status: "active",
        link: "https://meet.google.com",
    },
    {
        type: "In-Store",
        date: "Wednesday, February 19, 2025",
        time: "10:00 AM (GMT-6)",
        user: {
            name: "Mike Johnson",
            id: "ID129458",
            image: "/media/avatars/300-1.png",
        },
        products,
        status: "Fareview",
        link: "https://meet.google.com",
    },
];

const MeetingsDialog = ({ open, onClose, onAddNew , onEdit }: MeetingsDialogProps) => {

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent
                showCloseButton={false}
                className="max-w-[900px] !p-0 bg-gray-50"
            >
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">Meetings</span>
                        <button
                            className="text-gray-500 hover:text-gray-900 dark:hover:text-white focus:outline-none cursor-pointer"
                            aria-label="Close dialog"
                            onClick={() => onClose()}
                        >
                            <X className="w-5 h-5" />
                        </button>   
                    </DialogTitle>
                </DialogHeader>

                <DialogBody className="p-4 pt-0">
                    <div className="flex flex-col gap-4 max-h-[550px] overflow-y-auto">
                        {
                            meetings.map((item, index) => (
                                <MeetingItem 
                                meeting={item} 
                                key={index}
                                onEdit={onEdit}
                                />
                            ))
                        }
                    </div>

                    <div className="flex items-center justify-between w-full mt-6">
                        <Button
                            variant="outline"
                            className="py-5 px-10 border-black cursor-pointer"
                            onClick={() => onClose()}
                        >
                            Close
                        </Button>
                        <Button
                            className="py-5 px-10 cursor-pointer"
                            onClick={onAddNew}
                        >
                            Add New Meeting
                        </Button>
                    </div>
                </DialogBody>
            </DialogContent>
        </Dialog>
    );
};

export default MeetingsDialog;
