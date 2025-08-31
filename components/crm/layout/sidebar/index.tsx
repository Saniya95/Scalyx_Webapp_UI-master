'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CRM_MENU } from './config';
import Image from 'next/image';

export function CrmSidebar() {
  const pathname = usePathname();

  return (
    <aside className="">
      <nav className="flex flex-col gap-3">
        {CRM_MENU.map(item => {
          const active = item?.activePath ? pathname.startsWith(item.activePath) : pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex flex-col items-center gap-1.5 text-[13px] font-normal px-4  rounded-r-lg py-2.5 text-gray-700
              ${active ? 'bg-white shadow-sm' : ''}    
              `}
            >
              <Image
              src={item.icon}
              alt={item.title}
              width={item?.size || 18}
              height={item?.size || 18}
              />
              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}