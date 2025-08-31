import { toAbsoluteUrl } from '@/lib/helpers';
import Link from 'next/link';

const HeaderLogo = () => {


    return (
        <div className='sm:block hidden'>
            <Link href="/crm">
                <img
                src={toAbsoluteUrl('/media/app/logo.svg')}
                className="min-h-[30px]"
                alt="Logo"
                />
                <p className='text-gray-500 font-medium mt-1 text-[15px]'>Admin Panel</p>
            </Link>
        </div>
    );
};

export { HeaderLogo };
