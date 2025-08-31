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

interface CallTranscriptionDialogProps {
    open: boolean;
    onClose: () => void;
}

const CallTranscriptionDialog = ({ open, onClose }: CallTranscriptionDialogProps) => {

    const messages = [
        { sender: "Agent", text: "Hello, Mike. This is Andy Cooper from Johnny Dang and Co. How are you today?" },
        { sender: "Client", text: "Hi, I’m doing well, thanks." },
        { sender: "Agent", text: "That’s great to hear! I’m calling regarding your interest in the Yellow Gold Ring 'Memories, Moments.' I wanted to check if you had any questions or if I could assist you with anything." },
        { sender: "Client", text: "Yes, I was wondering about the ring size options." },
        { sender: "Agent", text: "Absolutely! We offer a range of sizes, and if you’re unsure about your size, we can guide you on how to measure it or send a ring sizer. Would you like assistance with that?" },
        { sender: "Client", text: "That would be helpful." },
        { sender: "Agent", text: "Perfect! I can send you a quick guide via email or WhatsApp. Also, this ring is available for customization—would you be interested in engraving or any other personalization?" },
        { sender: "Client", text: "Oh, I didn’t know that! What kind of engraving options do you have?" },
        { sender: "Agent", text: "We offer initials, names, special dates, or short messages. It’s a lovely way to make the piece even more meaningful." },
        { sender: "Client", text: "That sounds great! I might consider adding a date." },
        { sender: "Agent", text: "Wonderful! I can add that note to your order for when you decide. Additionally, we have a special promotion on this ring at the moment—would you like me to share the details?" },
        { sender: "Client", text: "Yes, please." },
        { sender: "Agent", text: "Right now, we’re offering [mention discount, free shipping, or other promotions], but it’s for a limited time. If you’re ready, I can help you finalize your purchase today." },
        { sender: "Client", text: "That’s good to know. I just need a little time to think." },
        { sender: "Agent", text: "Of course! Take your time. I’ll follow up in a couple of days to see if you have any questions. Meanwhile, I’ll send you the size guide and engraving options. Would you prefer email or WhatsApp?" },
        { sender: "Client", text: "WhatsApp works best for me." },
        { sender: "Agent", text: "Perfect! I’ll send it shortly. Thank you for your time, Mike. Let me know if you need anything else, and I look forward to assisting you soon." },
        { sender: "Client", text: "Thank you!" },
        { sender: "Agent", text: "Have a wonderful day!" },
    ];

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent showCloseButton={false} className="min-w-[60%] !p-0 bg-gray-50">
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">Call Transcription</span>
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

                        <div className="py-4 space-y-4 text-gray-600 text-[13px] h-[400px] overflow-y-auto">
                            {messages.map((msg, i) => (
                                <div key={i} className="flex gap-1.5">
                                    <span className="">{msg.sender}:</span>
                                    <span>{msg.text}</span>
                                </div>
                            ))}
                        </div>

                    </div>
                    <div className='flex items-end justify-end w-full mt-6'>
                        <Button
                            className='py-5 px-10 cursor-pointer'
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

export default CallTranscriptionDialog;