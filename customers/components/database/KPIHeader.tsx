import { Button } from '@/components/ui/button';

export default function KPIHeader() {
  return (
    <div className="flex gap-4">
      <div className="flex-1 bg-[#EEF5E5] text-[#1A1A1A] rounded-xl border px-6 py-4">
        <div className="text-[13px] text-gray-700">Yearly Total Spend</div>
        <div className="text-[32px] font-semibold">$6,892</div>
      </div>
      <div className="flex-1 bg-[#EEF5E5] text-[#1A1A1A] rounded-xl border px-6 py-4">
        <div className="text-[13px] text-gray-700">Yearly Retention Rate</div>
        <div className="text-[32px] font-semibold">50%</div>
      </div>
      <div className="flex-[1.5] bg-white rounded-xl border px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-[13px] font-semibold">Scalyx Intelligence Notifications</div>
          <button className="w-8 h-8 rounded-full text-gray-600 bg-gray-100">➳</button>
        </div>
        <p className="text-[12px] text-gray-600 mt-2">Activity metrics for 3 customers have declined. Please review their recent engagement and purchase history to identify potential concerns and consider follow-up actions to improve retention.</p>
      </div>
    </div>
  );
}
