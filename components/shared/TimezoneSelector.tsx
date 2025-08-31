import React from 'react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Globe } from 'lucide-react';

const timeZones = [
    { id: "chicago", name: "Chicago (GMT-6)" },
    { id: "new-york", name: "New York (GMT-5)" },
    { id: "los-angeles", name: "Los Angeles (GMT-8)" },
    { id: "london", name: "London (GMT+0)" },
];

interface TimezoneSelectorProps {
    timezone : string ,
    onTimezoneChange: (val: string) => void
}


const TimezoneSelector = ({ timezone , onTimezoneChange} : TimezoneSelectorProps) => {
    return (
        <div>
            <h3 className="text-sm font-medium mb-2">Time Zone</h3>
            <Select value={timezone} onValueChange={onTimezoneChange}>
                <SelectTrigger className="w-full py-6">
                    <SelectValue placeholder="Select timezone" />
                </SelectTrigger>
                <SelectContent>
                    {timeZones.map((tz) => (
                        <SelectItem key={tz.id} value={tz.id}>
                            <div className="flex items-center gap-2 text-gray-700">
                                <Globe size={16} />
                                <span>{tz.name}</span>
                            </div>
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}

export default TimezoneSelector