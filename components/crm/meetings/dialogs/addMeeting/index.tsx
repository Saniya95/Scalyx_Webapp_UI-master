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
import { X } from "lucide-react";
import TimezoneSelector from "@/components/shared/TimezoneSelector";
import MeetingTypeSelector from "@/components/shared/MeetingTypeSelector";
import StaffSelector from "@/components/shared/StaffSelector";
import TimeSlotSelector from "@/components/shared/TimeSlotSelector";
import { useMeetingContext } from "@/components/crm/context/useMeetingContext";
import CustomerForm from "./CustomerForm";

interface AddMeetingDialogProps {
    open: boolean;
    onClose: () => void;
    onNext: () => void;
}


const AddMeetingDialog = ({ open, onClose , onNext }: AddMeetingDialogProps) => {
    const { form, setForm , meetingDialogMode : mode  } = useMeetingContext();

    const updateForm = <K extends keyof typeof form>(key: K, value: typeof form[K]) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent 
            showCloseButton={false} 
            className="max-w-[900px] !p-0 bg-gray-50"
            >
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">
                            {mode === "edit" ? "Edit Meeting" : "Add Meeting"}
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
                <DialogBody className="p-4 pt-0 max-h-[500px] overflow-y-auto space-y-4">
                    <CustomerForm />

                    <div className="grid md:grid-cols-[0.95fr_1.1fr_0.95fr] grid-cols-1 gap-6 bg-white p-4 rounded-lg border">
                        <div className="flex flex-col justify-between gap-4">
                            <MeetingTypeSelector
                                value={form.meetingType}
                                onChange={(val) => updateForm("meetingType", val)}
                            />
                            <StaffSelector
                                value={form.selectedStaff}
                                onChange={(val) => updateForm("selectedStaff", val)}
                            />
                        </div>
                        <div className="flex flex-col gap-8 border-x px-4">
                            <Calendar
                                mode="single"
                                selected={form.selectedDate}
                                onSelect={(val) => updateForm("selectedDate", val)}
                                className="rounded-md border"
                                defaultMonth={new Date()}
                            />
                            <div>
                                <TimezoneSelector
                                    timezone={form.timezone}
                                    onTimezoneChange={(val) => updateForm("timezone", val)}
                                />
                            </div>
                        </div>
                        <TimeSlotSelector
                            value={form.selectedTime}
                            onChange={(val) => updateForm("selectedTime", val)}
                        />
                    </div>
                </DialogBody>
                <div className="flex items-center justify-between w-full mt-6 p-4">
                    <Button
                        variant="outline"
                        className="py-5 px-10 border-black cursor-pointer"
                        onClick={onClose}
                    >
                        {'Cancel'}
                    </Button>
                    <Button className="py-5 px-10 cursor-pointer" onClick={onNext}>
                        Next Step
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default AddMeetingDialog;
