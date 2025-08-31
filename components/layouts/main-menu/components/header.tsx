import { cn } from '@/lib/utils';
import { useScrollPosition } from '@/hooks/use-scroll-position';
import { HeaderLogo } from './header-logo';
import { HeaderTopbar } from './header-topbar';
import { Menus } from './menus';

const Header = () => {
    const scrollPosition = useScrollPosition();
    const headerSticky: boolean = scrollPosition > 0;

    return (
        <header
            className={cn(
                'flex items-center shrink-0 bg-background shadow-lg py-4 lg:py-0 h-(--header-height) z-50',
                // headerSticky &&
                // 'fixed z-10 top-0 left-0 right-0 shadow-xs backdrop-blur-md bg-background/70 pe-[var(--removed-body-scroll-bar-size,0px)]',
            )}
            data-header-sticky={headerSticky ? 'on' : 'off'}
        >
            <div className="w-full flex items-center justify-between px-8">
                <HeaderLogo />
                <Menus />
                <HeaderTopbar />
            </div>
        </header>
    );
};

export { Header };
