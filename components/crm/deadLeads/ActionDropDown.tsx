import * as React from "react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    EllipsisVertical,
    RotateCw,
    X,
} from "lucide-react";


const ActionDropdown = () => {

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className="cursor-pointer">
                    <EllipsisVertical size={20} />
                </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-[140px] p-0 overflow-hidden" align="end">
                <DropdownMenuItem className="rounded-none py-2.5 px-3 cursor-pointer">
                    <RotateCw size={16} />
                    <span>Restore</span>
                </DropdownMenuItem>

                <DropdownMenuItem 
                className="text-red-600 focus:text-red-600 focus:bg-red-50 rounded-none py-2.5 px-3 cursor-pointer"
                >
                    <X size={18} />
                    <span>Delete</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}


export default ActionDropdown