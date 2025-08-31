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

interface EmailDialogProps {
    open: boolean;
    onClose: () => void;
    onRespond: () => void;
}

const EmailDialog = ({ open, onClose, onRespond }: EmailDialogProps) => {


    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent showCloseButton={false} className="max-w-2xl !p-0 bg-gray-50">
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">Email Transcription</span>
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
                        <div className="flex items-center justify-between border-b pb-4">
                            <div className="flex items-center gap-2">
                                <Image
                                    src={toAbsoluteUrl(`/media/avatars/300-1.png`)}
                                    alt={'Mike'}
                                    width={45}
                                    height={45}
                                    className="rounded-lg object-cover"
                                />
                                <div>
                                    <div className="font-medium">{'Mike Johnson'}</div>
                                    <div className="text-xs text-gray-500">{'mikejho@gmail.com'}</div>
                                </div>
                            </div>
                            <div className="text-sm text-muted-foreground">
                                21.12.2024 3:24 PM
                            </div>
                        </div>
                        <p className="py-6 text-sm text-gray-600 border-b">
                            Dear Scalyx,
                            <br />
                            <br />
                            I hope this message finds you well. I’m interested in purchasing the "Memories, Moments" ring and truly admire its design and craftsmanship. However, I was wondering if it's possible to receive a 5% discount on this item.
                            <br />
                            <br />
                            Looking forward to your response.
                            <br />
                            <br />
                            Best regards,
                        </p>
                        <div className="flex items-center gap-2 text-sm py-4">
                            <p>Respond by: </p>
                            <div className="flex items-center gap-1 text-gray-500">
                                <Image
                                    src={toAbsoluteUrl(`/media/avatars/300-14.png`)}
                                    alt={'Andy Cooper'}
                                    width={30}
                                    height={30}
                                    className="rounded-full object-cover"
                                />
                                <span>
                                    Andy Cooper
                                </span>
                            </div>
                        </div>
                        <p className="text-sm text-gray-500 ">Dear Mike Johnson,</p>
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
                            onClick={onRespond}
                        >
                            Respond
                        </Button>
                    </div>
                </DialogBody>
            </DialogContent>
        </Dialog>
    );
}

export default EmailDialog;