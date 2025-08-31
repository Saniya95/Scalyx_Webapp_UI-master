"use client";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMeetingContext } from "../../context/useMeetingContext";
import { addMonths, setMonth } from "date-fns";

const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const CalendarControls = () => {
    const { calendarDate, setCalendarDate } = useMeetingContext();

    const handlePrev = () => {
        setCalendarDate(addMonths(calendarDate!, -1));
    };

    const handleNext = () => {
        setCalendarDate(addMonths(calendarDate!, 1));
    };

    const handleSelectMonth = (monthIndex: number) => {
        setCalendarDate(setMonth(calendarDate!, monthIndex));
    };

    return (
        <div className="flex items-center gap-2">
            <Button className="cursor-pointer" variant="outline" size="icon" onClick={handlePrev}>
                <ChevronLeft size={16} />
            </Button>

            <Select
                value={months[calendarDate.getMonth()]}
                onValueChange={(val) => {
                    const monthIndex = months.indexOf(val);
                    handleSelectMonth(monthIndex);
                }}
            >
                <SelectTrigger className="w-[120px] h-[37px]">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {months.map((m, i) => (
                        <SelectItem key={i} value={m}>
                            {m}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            <Button className="cursor-pointer" variant="outline" size="icon" onClick={handleNext}>
                <ChevronRight size={16} />
            </Button>
        </div>
    );
};

export default CalendarControls;
