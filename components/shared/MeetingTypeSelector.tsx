import { Video, Phone, Building2 } from "lucide-react";
import { Button } from "../ui/button";

const meetingTypes = [
    { id: 1, type: "video", label: "Video Call", icon: Video },
    { id: 2, type: "in-store", label: "In-Store", icon: Building2 },
    { id: 3, type: "phone", label: "Phone Call", icon: Phone },
];


interface MeetingTypeSelectorProps { 
    value: string; 
    onChange: (val: string) => void 
}


const MeetingTypeSelector = ({ value, onChange }: MeetingTypeSelectorProps) => (
    <div className="space-y-2">
        {meetingTypes.map((item) => (
            <Button
                key={item.id}
                variant={value === item.type ? "default" : "outline"}
                className="w-full flex items-center justify-center gap-2 py-6 cursor-pointer"
                onClick={() => onChange(item.type)}
            >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
            </Button>
        ))}
    </div>
);

export default MeetingTypeSelector