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
import ActionToolbar from "../shared/ActionToolbar";

interface SendSmsProps {
    open: boolean;
    onClose: () => void;
    onSend: () => void;
    onCancel: () => void
}

interface CategoryOption {
    label : string 
    value: string
}

const categories: CategoryOption[] = [
    { value: "business", label: "Business" },
    { value: "payment", label: "Payment" },
    { value: "proposal", label: "Proposal" },
    { value: "negotiation", label: "Negotiation" },
];

const SendSmsDialog = ({ open, onClose, onSend , onCancel }: SendSmsProps) => {


    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent showCloseButton={false} className="max-w-[500px] !p-0 bg-gray-50">
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">SMS</span>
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
                        <p className="text-[13px]">
                            Hi Mike Johnson, this is Andy Cooper from Johny Dang & Co. Just following up on your interest in the Memories, Moments yellow gold ring. (<span className="text-blue-500">https://www.scalyx.com/3hf647</span>)

                            <br />
                            <br />

                            <span>
                                Let me know if you have any questions or need assistance. Happy to help!
                            </span>
                        
                        </p>
                        <div className="flex items-center justify-end gap-3 mt-6">
                            <ActionToolbar
                            defaultCategory="business"
                            categories={categories}
                            onLike={() => ''}
                            onDislike={() => ''}
                            onCategoryChange={() => ''}
                            onRefresh={() => ''}
                            />
                        </div>
                    </div>
                    <div className='flex items-center justify-between w-full mt-6'>
                        <Button
                            variant='outline'
                            className='py-5 px-10 border-black'
                            onClick={() => onCancel()}
                        >
                            Cancel
                        </Button>
                        <Button
                            className='py-5 px-10'
                            onClick={onSend}
                        >
                            Send SMS
                        </Button>
                    </div>
                </DialogBody>
            </DialogContent>
        </Dialog>
    );
}

export default SendSmsDialog;