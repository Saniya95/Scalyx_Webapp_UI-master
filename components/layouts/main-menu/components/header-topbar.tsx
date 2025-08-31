import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UserDropdownMenu } from '../../layout-1/shared/topbar/user-dropdown-menu';
import { Bell, MessageSquare } from 'lucide-react'
import { Badge } from '@/components/ui/badge';

const HeaderTopbar = () => {
    return (
        <div className="flex items-center flex-wrap gap-4 lg:gap-5">
            <Button className='bg-white border border-black text-black hover:text-white'>
                Exchange
            </Button>
            <div className='relative'>
                <Bell size={20} color='#6a7282' />
                <Badge
                    className="h-[14px] min-w-[14px] rounded-full px-1 font-mono tabular-nums absolute -top-1 -right-1.5 text-[11px]"
                    variant="destructive"
                >
                    5
                </Badge>    
            </div>
            <MessageSquare size={20} color='#6a7282 ' />

            <UserDropdownMenu
                trigger={
                    <div className='flex items-center gap-1 cursor-pointer'>
                        <div className='bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center text-sm'>G</div>
                        <ChevronDown size={14} color='#6a7282 ' />
                    </div>
                }
            />
        </div>
    );
};

export { HeaderTopbar };
