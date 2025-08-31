"use client";
import { Users, BarChart3 } from 'lucide-react';

export default function SupplierSidebar() {
  const items = [
    { title: 'Database', icon: Users },
    { title: 'Performance', icon: BarChart3 },
  ];

  return (
    <aside>
      <nav className="flex flex-col gap-3">
        {items.map(({ title, icon: Icon }) => (
          <div
            key={title}
            className="flex flex-col items-center gap-1.5 text-[13px] font-normal px-4 rounded-r-lg py-2.5 text-gray-700 bg-white shadow-sm"
          >
            <Icon className="size-[18px]" strokeWidth={1.75} />
            <span>{title}</span>
          </div>
        ))}
      </nav>
    </aside>
  );
}

