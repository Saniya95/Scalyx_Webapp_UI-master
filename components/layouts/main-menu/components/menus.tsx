import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetBody,
    SheetContent,
    SheetHeader,
    SheetTrigger,
} from '@/components/ui/sheet';
import { MegaMenu } from './mega-menu';
import { MegaMenuMobile } from './mega-menu-mobile';
import { usePathname } from 'next/navigation';

const Menus = () => {
    const pathname = usePathname();
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const isMobile = useIsMobile();

    // Close sheet when route changes
    useEffect(() => {
        setIsSheetOpen(false);
    }, [pathname]);

    return (
        <div>
            <div className="flex items-stretch gap-1.5 lg:gap-10 grow">
                {!isMobile ? (
                    <MegaMenu />
                ) : (
                    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                        <SheetTrigger asChild>
                            <Button>
                                <Menu />
                            </Button>
                        </SheetTrigger>
                        <SheetContent
                            className="p-0 gap-0 w-[275px]"
                            side="left"
                            close={false}
                        >
                            <SheetHeader className="p-0 space-y-0" />
                            <SheetBody className="p-0 flex flex-col grow">
                                <MegaMenuMobile />
                            </SheetBody>
                        </SheetContent>
                    </Sheet>
                )}
            </div>
        </div>
    );
};

export { Menus };
