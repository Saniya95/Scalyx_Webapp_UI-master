import Heading from '@/components/shared/Heading'
import { useParams } from 'next/navigation'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EllipsisVertical, Pencil, X } from 'lucide-react';
import { useLeadDetailsContext } from '../context/useLeadDetailsContext';


const Header = ( ) => {
    const params = useParams();
    const { setEditMode  } = useLeadDetailsContext();


    return (
        <div className='flex items-center justify-between'>
            <Heading title={`Pipeline ${params.leadId}`} />
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <button className="cursor-pointer">
                        <EllipsisVertical size={20} />
                    </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="w-[140px] p-0 overflow-hidden" align="end">
                    <DropdownMenuItem 
                    className="rounded-none py-2.5 px-3 cursor-pointer"
                    onClick={() => setEditMode(true)}
                    >
                        <Pencil size={16} />
                        <span>Edit</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        className="text-red-600 focus:text-red-600 focus:bg-red-50 rounded-none py-2.5 px-3 cursor-pointer"
                    >
                        <X size={18} />
                        <span>Deactivate</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}

export default Header