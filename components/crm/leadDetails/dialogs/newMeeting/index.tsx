"use client";

import {
    Dialog,
    DialogBody,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";
import { X } from "lucide-react";
import TimezoneSelector from "@/components/shared/TimezoneSelector";
import MeetingTypeSelector from "@/components/shared/MeetingTypeSelector";
import StaffSelector from "@/components/shared/StaffSelector";
import TimeSlotSelector from "@/components/shared/TimeSlotSelector";

interface NewMeetingDialogProps {
    open: boolean;
    onClose: () => void;
    mode: 'edit' | 'new' ,
    onNext: () => void
}

const DateTimeSelector = ({ date, timezone, onDateChange, onTimezoneChange }: { date?: Date; timezone: string; onDateChange: (val?: Date) => void; onTimezoneChange: (val: string) => void }) => (
    <div className="flex flex-col gap-8 border-x px-4">
        <Calendar
            mode="single"
            selected={date}
            onSelect={onDateChange}
            className="rounded-md border"
            defaultMonth={new Date(2025, 1)}
        />
        <div>
            <TimezoneSelector timezone={timezone} onTimezoneChange={onTimezoneChange} />
        </div>
    </div>
);

const NewMeetingDialog = ({ open, onClose , mode , onNext }: NewMeetingDialogProps) => {
    const [meetingType, setMeetingType] = useState("video");
    const [selectedStaff, setSelectedStaff] = useState("andy-cooper");
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date(2025, 1, 19));
    const [timezone, setTimezone] = useState("chicago");
    const [selectedTime, setSelectedTime] = useState("10:00 AM");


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
                    <div className="grid md:grid-cols-[0.95fr_1.1fr_0.95fr] grid-cols-1 gap-6 bg-white p-4 rounded-lg">
                        <div className="flex flex-col justify-between gap-4">
                            <MeetingTypeSelector value={meetingType} onChange={setMeetingType} />
                            <StaffSelector value={selectedStaff} onChange={setSelectedStaff} />
                        </div>
                        <DateTimeSelector 
                        date={selectedDate} 
                        timezone={timezone} 
                        onDateChange={setSelectedDate} 
                        onTimezoneChange={setTimezone} 
                        />
                        <TimeSlotSelector 
                        value={selectedTime} 
                        onChange={setSelectedTime} 
                        />
                    </div>
                </DialogBody>
                <div className="flex items-center justify-between w-full mt-6 p-4">
                    <Button variant="outline" className="py-5 px-10 border-black cursor-pointer" onClick={onClose}>
                        {
                            mode === 'edit'
                            ?
                                'Cancel'
                            : 
                                'Back'
                        }
                    </Button>
                    <Button className="py-5 px-10 cursor-pointer" onClick={onNext}>
                        Next Step
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default NewMeetingDialog;