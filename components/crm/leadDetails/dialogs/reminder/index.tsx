"use client";

import {
    Dialog,
    DialogBody,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Pencil, X } from "lucide-react";

interface Reminder {
    date: string
    time: string
    description: string
}

interface ReminderDialogProps {
    open: boolean;
    onClose: () => void;
    onAddNew: () => void
}

const reminders: Reminder[] = [
    {
        date: '23.12.2024',
        time: '1:30 PM',
        description: 'Send prices for Memories, Moment rings made in yellow gold, white gold, and platinum.'
    },
    {
        date: '22.12.2024',
        time: '2:00 PM',
        description: 'Send prices for Memories, Moment rings made in yellow gold, white gold, and platinum.'
    },
    {
        date: '20.12.2024',
        time: '12:00 PM',
        description: 'Send prices for Memories, Moment rings made in yellow gold, white gold, and platinum.'
    },
]

const ReminderDialog = ({ open, onClose , onAddNew }: ReminderDialogProps) => {


    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent showCloseButton={false} className="max-w-[800px] !p-0 bg-gray-50">
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">Reminders</span>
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
                    <div className="space-y-4">
                        {
                            reminders.map((item, index) => (
                                <div
                                    className="bg-white border hover:border-gray-500 duration-200 ease-in-out rounded-lg p-2"
                                    key={index}
                                >
                                    <div className="flex items-center justify-between border-b pb-2">
                                        <div className="flex items-center gap-10">
                                            <div className="text-sm space-x-1.5">
                                                <span className="font-medium">Date:</span>
                                                <span className="text-gray-700">
                                                    {item.date}
                                                </span>
                                            </div>
                                            <div className="text-sm space-x-1.5">
                                                <span className="font-medium">Time:</span>
                                                <span className="text-gray-700">
                                                    {item.time}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center">
                                            <button
                                                className="text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 rounded-lg p-1.5 focus:outline-none cursor-pointer"
                                                aria-label="Close dialog"
                                                onClick={() => ''}
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button
                                                className="text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 rounded-lg p-1.5 focus:outline-none cursor-pointer"
                                                aria-label="Close dialog"
                                                onClick={() => ''}
                                            >
                                                <X className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                    <p className="pt-2 text-[13px] text-gray-700">
                                        {item.description}
                                    </p>
                                </div>
                            ))
                        }

                    </div>
                    <div className='flex items-center justify-between w-full mt-6'>
                        <Button
                            variant='outline'
                            className='py-5 px-10 border-black cursor-pointer'
                            onClick={() => onClose()}
                        >
                            Close
                        </Button>
                        <Button
                            className='py-5 px-10 cursor-pointer'
                            onClick={() => onAddNew()}
                        >
                            Add New Reminder
                        </Button>
                    </div>
                </DialogBody>
            </DialogContent>
        </Dialog>
    );
}

export default ReminderDialog;