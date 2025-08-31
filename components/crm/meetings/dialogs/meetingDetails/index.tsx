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
import { toAbsoluteUrl } from "@/lib/helpers";
import Image from "next/image";
import DeleteMeetingAlertDialog from "@/components/crm/leadDetails/dialogs/meetings/DeleteAlertDialog";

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

interface MeetingDetailsDialogProps {
    open: boolean;
    onClose: () => void;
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

const meeting: Meeting = {
    type: "Video Call",
    date: "Wednesday, February 19, 2025",
    time: "10:00 AM (GMT-6)",
    user: {
        name: "Mike Johnson",
        id: "ID129458",
        image: "/media/avatars/300-1.png",
    },
    products,
    status: "accepted",
    link: "https://meet.google.com",
};

const MeetingDetailsDialog = ({ open, onClose, onEdit }: MeetingDetailsDialogProps) => {

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent
                showCloseButton={false}
                className="max-w-[900px] !p-0 bg-gray-50"
            >
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">Meeting Details</span>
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
                    <div className="bg-white rounded-lg border p-3 max-h-[550px] overflow-y-auto">
                        <MeetingItem
                            meeting={meeting}
                        />
                        <div className="mt-6 border-t pt-4">
                            <h6 className="text-sm font-semibold">Assigned Staff</h6>
                            <div className="flex items-center gap-2 mt-2">
                                <Image
                                    className="w-10 h-10 rounded-full object-cover"
                                    src={toAbsoluteUrl(`/media/avatars/300-14.png`)}
                                    alt="Mike Johnson"
                                    width={40}
                                    height={40}
                                />
                                <div className="">
                                    <p className="font-semibold text-sm">Andy Cooper</p>
                                    <p className="text-xs text-gray-500">
                                        Sales Manager
                                    </p>
                                </div>

                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between w-full mt-6">
                        <Button
                            variant="outline"
                            className="py-5 px-10 border-black cursor-pointer"
                            onClick={() => onClose()}
                        >
                            Close
                        </Button>
                        <div className="space-x-3">
                            <DeleteMeetingAlertDialog
                            trigger={
                                <Button
                                    variant='outline'
                                    className="py-5 px-10 cursor-pointer border-red-600 text-red-600 hover:text-red-700 hover:border-red-700"
                                >
                                    Delete
                                </Button>
                            }
                            />
                            <Button
                                className="py-5 px-10 cursor-pointer"
                                onClick={onEdit}
                            >
                                Edit Meeting
                            </Button>
                        </div>
                    </div>
                </DialogBody>
            </DialogContent>
        </Dialog>
    );
};

export default MeetingDetailsDialog;
