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

interface CallDialogProps {
    open: boolean;
    onClose: () => void;
    onCall: () => void;
    onCancel: () => void
}

const CallDialog = ({ open, onClose, onCall, onCancel }: CallDialogProps) => {


    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent showCloseButton={false} className="max-w-[500px] !p-0 bg-gray-50">
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">Call</span>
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
                    <div className="bg-white border rounded-lg p-4 ">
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
                        <div className="flex items-center text-sm mt-6">
                            <h6 className="w-[60px] font-medium">Phone:</h6>
                            <p className="text-[14px]">+1 (555) 987-6543</p>
                        </div>

                    </div>
                    <div className='flex items-center justify-end w-full mt-6 gap-4'>
                        <Button
                            variant='outline'
                            className='py-5 px-10 border-black cursor-pointer'
                            onClick={() => onCancel()}
                        >
                            Cancel
                        </Button>
                        <Button
                            className='py-5 px-10 cursor-pointer'
                            onClick={onCall}
                        >
                            Call
                        </Button>
                    </div>
                </DialogBody>
            </DialogContent>
        </Dialog>
    );
}

export default CallDialog;