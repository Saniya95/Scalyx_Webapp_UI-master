import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
} from "@/components/ui/select";
import { toAbsoluteUrl } from "@/lib/helpers";
import Image from "next/image";

const staffMembers = [
    { id: "andy-cooper", name: "Andy Cooper", title: "Sales Manager", image: "/media/avatars/300-14.png" },
    { id: "jane-smith", name: "Jane Smith", title: "Senior Sales Manager", image: "/media/avatars/300-24.png" },
    { id: "john-doe", name: "John Doe", title: "Account Executive", image: "/media/avatars/300-34.png" },
];

interface StaffSelectorProps { 
    value: string; 
    onChange: (val: string) => void 
}


const StaffSelector = ({ value, onChange }: StaffSelectorProps) => {
    const selected = staffMembers.find((s) => s.id === value) || staffMembers[0];
    return (
        <div>
            <h3 className="text-sm font-medium mb-2">Assigned Staff</h3>
            <Select value={value} onValueChange={onChange}>
                <SelectTrigger className="w-full py-6">
                    <div className="flex items-center gap-2">
                        <Image
                            className="w-10 h-10 rounded-full object-cover"
                            src={toAbsoluteUrl(selected.image)}
                            alt={selected.name}
                            width={40}
                            height={40}
                        />
                        <div>
                            <div className="font-medium">{selected.name}</div>
                            <div className="text-xs text-gray-500">{selected.title}</div>
                        </div>
                    </div>
                </SelectTrigger>
                <SelectContent>
                    {staffMembers.map((staff) => (
                        <SelectItem key={staff.id} value={staff.id}>
                            <div className="flex items-center gap-2">
                                <Image
                                    className="w-10 h-10 rounded-full object-cover"
                                    src={toAbsoluteUrl(staff.image)}
                                    alt={staff.name}
                                    width={40}
                                    height={40}
                                />
                                <div>
                                    <div className="font-medium">{staff.name}</div>
                                    <div className="text-xs text-gray-500">{staff.title}</div>
                                </div>
                            </div>
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
};

export default StaffSelector