import { cn } from '@/lib/utils';
import { MENU_MEGA } from '@/config/main-menu.config';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export function MegaMenu() {
    const pathname = usePathname();

    const linkClass = `
    text-sm text-gray-700 font-normal rounded-none px-4 border-b border-transparent
    hover:text-primary hover:bg-transparent 
    focus:text-primary focus:bg-transparent 
    data-[active=true]:text-mono data-[active=true]:bg-gray-100 data-[active=true]:border  data-[active=true]:rounded-lg
    data-[state=open]:text-mono data-[state=open]:bg-transparent
  `;

    const showLength = 8;

    return (
        <NavigationMenu viewport={false}>
            <NavigationMenuList className="">
                {
                    MENU_MEGA.slice(0, showLength).map((item,idx) => (
                        <NavigationMenuItem key={idx}>
                            <NavigationMenuLink asChild>
                                <Link
                                    href={item.path || '/'}
                                    className={cn(linkClass)}
                                    data-active={
                                        item.activePath 
                                        ? 
                                        pathname.startsWith(item.activePath) 
                                        : item.path === pathname 
                                    }
                                >
                                    {item.title}
                                </Link>
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                    ))
                }
                {
                    MENU_MEGA.slice(showLength).length > 0 && (
                        <NavigationMenuItem>
                            <NavigationMenuTrigger className='text-gray-700'>More</NavigationMenuTrigger>
                            <NavigationMenuContent className=''>
                                <ul className="grid w-[200px] gap-4">
                                    <li>
                                        {
                                            MENU_MEGA.slice(showLength).map((item,idx) => (
                                                <NavigationMenuLink 
                                                asChild 
                                                className='text-gray-500'
                                                key={idx}
                                                >
                                                    <Link href={item.path || '/'}>
                                                        {item.title}
                                                    </Link>
                                                </NavigationMenuLink>
                                            ))

                                        }
                                    </li>
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem>
                    )
                }
            </NavigationMenuList>
        </NavigationMenu>
    );
}
