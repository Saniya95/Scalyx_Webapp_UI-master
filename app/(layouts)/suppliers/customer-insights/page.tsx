"use client";
import { useRouter } from 'next/navigation';

export default function SupplierInsightsPage() {
  const router = useRouter();
  return (
    <div className="pb-10">
      <header className="flex items-center gap-2 border-b border-slate-200 py-4">
        <button onClick={() => router.back()} className="text-[13px] hover:underline">← Back</button>
        <h2 className="font-semibold text-base">Supplier Insights</h2>
      </header>
      <div className="mt-6 rounded-lg border bg-white p-6 text-[13px] text-gray-600">
        Insights dashboard placeholder.
      </div>
    </div>
  );
}
