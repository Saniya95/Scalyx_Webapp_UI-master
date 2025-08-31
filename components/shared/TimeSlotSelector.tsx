import React from 'react'
import { Button } from '../ui/button';

const generateTimeSlots = () => {
    const slots: string[] = [];
    const startHour = 10;
    const endHour = 13;
    const endMinute = 30;

    for (let hour = startHour; hour <= endHour; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            if (hour === endHour && minute > endMinute) break;
            const period = hour >= 12 ? "PM" : "AM";
            const displayHour = hour > 12 ? hour - 12 : hour;
            const displayMinute = minute === 0 ? "00" : minute;
            slots.push(`${displayHour}:${displayMinute} ${period}`);
        }
    }
    return slots;
};

const TimeSlotSelector = ({ value, onChange }: { value: string; onChange: (val: string) => void }) => {
    const slots = generateTimeSlots();
    return (
        <div className="flex flex-col">
            <div className="overflow-y-auto h-full pr-2">
                <div className="space-y-2">
                    {slots.map((time) => (
                        <Button
                            key={time}
                            variant={value === time ? "default" : "outline"}
                            className="w-full py-5 cursor-pointer"
                            onClick={() => onChange(time)}
                        >
                            {time}
                        </Button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TimeSlotSelector