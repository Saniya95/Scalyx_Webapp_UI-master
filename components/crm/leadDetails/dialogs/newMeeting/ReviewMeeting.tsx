"use client";

import {
    Dialog,
    DialogBody,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

import { Video , X, Globe } from "lucide-react";
import Image from "next/image";
import { toAbsoluteUrl } from "@/lib/helpers";

interface ReviewMeetingProps {
    open: boolean;
    onClose: () => void;
    mode: 'edit' | 'new',
    onComplete: () => void;
}

const ReviewMeeting = ({ open, onClose, mode , onComplete }: ReviewMeetingProps) => {

    const handleComplete = () => {
        onComplete()
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent showCloseButton={false} className="max-w-[900px] !p-0 bg-gray-50">
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">
                            {
                                mode === 'edit'
                                    ?
                                    'Edit Meeting'
                                    :
                                    'Book a Meeting'
                            }
                        </span>
                        <button
                            className="text-gray-500 hover:text-gray-900 dark:hover:text-white focus:outline-none cursor-pointer"
                            aria-label="Close dialog"
                            onClick={onClose}
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </DialogTitle>
                </DialogHeader>
                <DialogBody className="p-4 pt-0">
                    <div className="bg-white rounded-lg border flex items-center justify-center flex-col gap-4 max-h-[450px] py-12">
                        <h3 className="font-semibold text-lg">
                            Meeting Details
                        </h3>
                        <div className="w-[400px] border bg-white shadow-xs p-4 rounded-lg text-sm space-y-5">
                            <div className="flex items-center justify-between">
                                <h4 className="font-semibold">Meeting Type:</h4>
                                <div className="text-gray-700 flex items-center gap-2">
                                    <Video size={16} />
                                    <span>Video Call</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <h4 className="font-semibold">Meeting Date:</h4>
                                <div className="text-gray-700 flex items-center gap-2">
                                    <span>Wednesday, February 19, 2025</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <h4 className="font-semibold">Meeting Time:</h4>
                                <div className="text-gray-700 flex items-center gap-2">
                                    <span>10:00 AM</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <h4 className="font-semibold">Timezone:</h4>
                                <div className="text-gray-700 flex items-center gap-2">
                                    <Globe size={16} />
                                    <span>Chicago (GMT-6)</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <h4 className="font-semibold">Assigned Staff:</h4>
                                <div className="flex items-center gap-2">
                                    <Image
                                        className="w-8 h-8 rounded-full object-cover"
                                        src={toAbsoluteUrl('/media/avatars/300-12.png')}
                                        alt={'Andy cooper'}
                                        width={30}
                                        height={30}
                                    />
                                    <div>
                                        <div className="font-medium">{'Andy Cooper'}</div>
                                        <div className="text-xs text-gray-500">{'Sales Manager'}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p className="text-gray-500 text-[13px]">A link to the meeting will be sent to the customers’ Email</p>
                    </div>

                </DialogBody>
                <div className="flex items-center justify-between w-full mt-6 p-4 cursor-pointer">
                    <Button variant="outline" className="py-5 px-10 border-black cursor-pointer" onClick={onClose}>
                        {
                            mode === 'edit'
                                ?
                                'Cancel'
                                :
                                'Back'
                        }
                    </Button>
                    <Button className="py-5 px-10 cursor-pointer" onClick={handleComplete}>
                        {
                            mode === 'edit'
                                ?
                                'Save Changes'
                                :
                                'Confirm Meeting'
                        }
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default ReviewMeeting;
