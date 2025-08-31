"use client";
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { X, Upload } from 'lucide-react';
import { useEffect, useState } from 'react';
 

export default function DatabaseTable({ onSelectionChange, onRequestExport }: { onSelectionChange?: (count: number) => void; onRequestExport?: () => void; }) {
  type Row = {
    id: string;
    name: string;
    code: string;
    contact: string;
    address: string;
    email: string;
    phone: string;
    products: string;
  };

  const mockRows: Row[] = [
    {
      id: 'acme',
      name: 'ACME INC.',
      code: 'ACD-202501',
      contact: 'Tomas Taylor',
      address: '456 Maple Street, Sunnyvale, CA 94086',
      email: 'purchase@acme.com',
      phone: '+1 456 485 3294',
      products: 'Diamonds, Metals',
    },
    {
      id: 'gleamstone',
      name: 'GleamStone Supplies',
      code: 'ACD-202501',
      contact: 'James Anderson',
      address: '789 Pine Avenue, Brookfield, CA 94501',
      email: 'purchase@acme.com',
      phone: '+1 456 485 3294',
      products: 'Diamonds',
    },
    {
      id: 'goldencraft',
      name: 'GoldenCraft Components',
      code: 'ACD-202501',
      contact: 'Emma Robinson',
      address: '321 Briarwood Lane, Pleasantville, CA 90210',
      email: 'purchase@acme.com',
      phone: '+1 456 485 3294',
      products: 'Metals',
    },
    {
      id: 'sparklelinks',
      name: 'SparkleLinks Inc.',
      code: 'ACD-202501',
      contact: 'Michael Bennett',
      address: '654 Cedar Drive, Hilltop, CA 94016',
      email: 'purchase@acme.com',
      phone: '+1 456 485 3294',
      products: 'Prongs',
    },
    {
      id: 'royalgems',
      name: 'RoyalGems Parts',
      code: 'ACD-202501',
      contact: 'Olivia Carter',
      address: '987 Spruce Lane, Lakeview, CA 94110',
      email: 'purchase@acme.com',
      phone: '+1 456 485 3294',
      products: 'Gems, Diamonds',
    },
    {
      id: 'luxestone',
      name: 'LuxeStone Distributors',
      code: 'ACD-202501',
      contact: 'William Harrison',
      address: '135 Elm Street, Greenfield, CA 94502',
      email: 'purchase@acme.com',
      phone: '+1 456 485 3294',
      products: 'Metals, Gems',
    },
    {
      id: 'brilliantartistry',
      name: 'BrilliantArtistry Supplies',
      code: 'ACD-202501',
      contact: 'Sophia Martinez',
      address: '246 Oak Avenue, Clearwater, CA 94018',
      email: 'purchase@brilliantartistry.com',
      phone: '+1 456 485 3294',
      products: 'Artistic Stones, Gems',
    },
    {
      id: 'opulentcreations',
      name: 'OpulentCreations Co.',
      code: 'ACD-202501',
      contact: 'Ethan Clark',
      address: '159 Willow Street, Eastside, CA 94019',
      email: 'contact@opulentcreations.com',
      phone: '+1 456 485 3294',
      products: 'Gems, Precious Metals',
    },
    {
      id: 'goldenpeak',
      name: 'Golden Peak Metals',
      code: 'ACD-202512',
      contact: 'Ava Johnson',
      address: '234 Oakwood Lane, Pleasantville, CA 90210',
      email: 'sales@goldenpeak.com',
      phone: '+1 456 485 3294',
      products: 'Gold, Silver',
    },
  ];

  const [tab, setTab] = useState<'active' | 'deactivated'>('active');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  useEffect(() => {
    onSelectionChange?.(selected.size);
  }, [selected, onSelectionChange]);

  const visibleRows: Row[] = tab === 'active' ? mockRows : mockRows.slice(0, 3);
  const visibleIds = visibleRows.map((r) => r.id);
  const anySelected = visibleIds.some((id) => selected.has(id));
  const allSelected = anySelected && visibleIds.every((id) => selected.has(id));
  const isIndeterminate = anySelected && !allSelected;

  const toggleRow = (id: string, value: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (value) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const toggleAllVisible = (value: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (value) {
        visibleIds.forEach((id) => next.add(id));
      } else {
        visibleIds.forEach((id) => next.delete(id));
      }
      return next;
    });
  };
  return (
    <div className="bg-white rounded-lg border">
      <div className="px-4 py-3 flex items-center justify-end border-b">
  <div className="text-[12px] text-gray-500">Total Suppliers: 96</div>
      </div>
      <div className="px-4 py-3">
        <div className="flex items-center gap-3">
          {anySelected ? (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="h-8 px-3 text-[13px] border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400"
                onClick={() => alert(`Deactivate ${selected.size} supplier(s)`)}
              >
                <X className="size-3.5" />
                Deactivate
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 px-3 text-[13px] border-gray-400 text-gray-700 hover:bg-gray-50"
                onClick={() => onRequestExport?.()}
              >
                <span className="inline-flex items-center justify-center rounded-full border border-gray-400 text-gray-700 size-5">
                  <Upload className="size-3" />
                </span>
                Export
              </Button>
            </div>
          ) : null}
          <div className="relative flex-1">
            <input className="w-full rounded-md border px-3 py-2 text-[13px]" placeholder="Search supplier" />
          </div>
        </div>
      </div>

      <div className="px-4">
        <div className="flex gap-6 border-b border-gray-200">
          <button
            className={`text-[13px] pb-2 -mb-[1px] ${
              tab === 'active'
                ? 'text-gray-900 font-medium border-b-2 border-gray-900'
                : 'text-gray-500 hover:text-gray-800'
            }`}
            onClick={() => setTab('active')}
          >
            Active
          </button>
          <button
            className={`text-[13px] pb-2 -mb-[1px] ${
              tab === 'deactivated'
                ? 'text-gray-900 font-medium border-b-2 border-gray-900'
                : 'text-gray-500 hover:text-gray-800'
            }`}
            onClick={() => setTab('deactivated')}
          >
            Deactivated
          </button>
        </div>
      </div>

      <div className="overflow-auto max-h-[480px]">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-white shadow-xs">
            <tr className="text-gray-500">
              <th className="w-10 px-3 py-2 text-left">
                <Checkbox checked={isIndeterminate ? 'indeterminate' : allSelected} onCheckedChange={(v) => toggleAllVisible(Boolean(v))} />
              </th>
              <th className="px-3 py-2 text-left">Name / Code</th>
              <th className="px-3 py-2 text-left">Contact</th>
              <th className="px-3 py-2 text-left">Address</th>
              <th className="px-3 py-2 text-left">Email</th>
              <th className="px-3 py-2 text-left">Phone Number</th>
              <th className="px-3 py-2 text-left">Products</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr key={row.id} className="border-t">
                <td className="px-3 py-3">
                  <Checkbox checked={selected.has(row.id)} onCheckedChange={(v) => toggleRow(row.id, Boolean(v))} />
                </td>
                <td className="px-3 py-3">
                  <div className="font-medium text-gray-900">{row.name}</div>
                  <div className="text-[11px] text-gray-500">{row.code}</div>
                </td>
                <td className="px-3 py-3">{row.contact}</td>
                <td className="px-3 py-3">
                  <a href="#" className="text-blue-600 hover:underline">{row.address}</a>
                </td>
                <td className="px-3 py-3">
                  <a href={`mailto:${row.email}`} className="text-blue-600 hover:underline">{row.email}</a>
                </td>
                <td className="px-3 py-3">{row.phone}</td>
                <td className="px-3 py-3">{row.products}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
 

