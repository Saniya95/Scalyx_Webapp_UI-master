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
import Image from "next/image";
import { toAbsoluteUrl } from "@/lib/helpers";
import ReminderDatePicker from "./DatePicker";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

interface AddNewReminderDialogProps {
    open: boolean;
    onClose: () => void;
}

const AddNewReminderDialog = ({ open, onClose }: AddNewReminderDialogProps) => {
    const [values , setValues] = useState({
        reminder : 'Send prices for Memories, Moment rings made in yellow gold, white gold, and platinum.'
    })


    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent showCloseButton={false} className="max-w-[800px] !p-0 bg-gray-50">
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">Reminder</span>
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
                    <div className="bg-white border rounded-lg p-4">
                        <div className="flex items-center text-sm">
                            <h6 className="w-[60px] font-medium">Client:</h6>
                            <div className="flex items-center gap-2">
                                <Image
                                    className="w-10 h-10 rounded-full object-cover"
                                    src={toAbsoluteUrl(`/media/avatars/300-1.png`)}
                                    alt="Mike Johnson"
                                    width={40}
                                    height={40}
                                />
                                <div className="">
                                    <p className="font-semibold text-sm">Mike Johnson</p>
                                    <p className="text-xs text-gray-500">
                                        ID129458
                                    </p>
                                </div>

                            </div>
                        </div>
                        <div className="flex items-center gap-6 mt-6">
                            <div className="flex-1 flex items-center text-sm">
                                <h6 className="w-[60px] font-medium">Date:</h6>
                                <div className="flex-1">
                                    <ReminderDatePicker />
                                </div>
                            </div>
                            <div className="flex-1 flex items-center text-sm">
                                <h6 className="w-[60px] font-medium">Time:</h6>
                                <div className="flex-1">
                                    <input type="time" className="w-full border py-1.5 shadow-xs rounded-lg px-2" />
                                </div>
                            </div>
                        </div>
                        <div className="border-t mt-6 pt-3">
                            <Label htmlFor="desc" className="font-medium">
                                Reminder:
                            </Label>
                            <Textarea
                            className="border-none outline-none bg-transparent mt-2 resize-none shadow-none h-[150px]"
                            value={values.reminder}
                            onChange={e => {
                                setValues(prev => ({...prev , reminder : e.target.value}))
                            }}
                            />
                        </div>
                    </div>

                    {/* Footer */}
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
                            onClick={onClose}
                        >
                            Set Reminder
                        </Button>
                    </div>
                </DialogBody>
            </DialogContent>
        </Dialog>
    );
}

export default AddNewReminderDialog;