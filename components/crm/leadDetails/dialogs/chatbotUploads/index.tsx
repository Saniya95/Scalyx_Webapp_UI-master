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

interface ChatbotUploadsDialogProps {
    open: boolean;
    onClose: () => void;
}

const ChatbotUploadsDialog = ({ open, onClose }: ChatbotUploadsDialogProps) => {
    const images = [
        '36.jpg',
        '37.jpg',
        '38.jpg',
        '39.jpg',
        '47.png',
        '46.png',
        '45.png',
        '43.png',
        '44.png',
        '36.jpg',
        '37.jpg',
        '38.jpg',
    ]

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent showCloseButton={false} className="max-w-[620px] !p-0 bg-gray-50">
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">Chatbot Uploads</span>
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
                    <div className="grid md:grid-cols-3 grid-cols-2 gap-4 max-h-[450px] overflow-y-auto">
                        {
                            images.map((item,index) => (
                                <Image 
                                key={index}
                                src={toAbsoluteUrl(`/media/products/${item}`)}
                                alt='Chatbot Upload'
                                width={100}
                                height={100}
                                className="w-full rounded-lg object-cover"
                                />
                            ))
                        }
                    </div>
                    <div className='flex items-end justify-end w-full mt-6'>
                        <Button
                            className='py-5 px-10'
                            onClick={() => onClose()}
                        >
                            Close
                        </Button>
                    </div>
                </DialogBody>
            </DialogContent>
        </Dialog>
    );
}

export default ChatbotUploadsDialog;