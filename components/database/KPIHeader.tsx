export default function KPIHeader() {
  return (
    <div className="flex gap-4">
      {/* KPI: Yearly Total Purchase Orders */}
      <div className="flex-1 bg-[#EEF5E5] rounded-xl border px-6 py-4">
        <div className="text-[13px] text-gray-700">Yearly Total Purchase Orders</div>
        <div className="text-[32px] font-semibold">425</div>
      </div>

      {/* KPI: Yearly Total Spend */}
      <div className="flex-1 bg-[#EEF5E5] rounded-xl border px-6 py-4">
        <div className="text-[13px] text-gray-700">Yearly Total Spend</div>
        <div className="text-[32px] font-semibold">$136,042</div>
      </div>

      {/* Intelligence notice */}
      <div className="flex-[1.5] bg-white rounded-xl border px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-[13px] font-semibold">Scalyx Intelligence Notifications</div>
          <button aria-label="Open intelligence" className="w-8 h-8 rounded-full text-gray-600 bg-gray-100">➳</button>
        </div>
        <p className="text-[12px] text-gray-600 mt-2">
          3 vendors show declining performance. Review their recent data to identify root causes
          and take corrective actions to maintain quality and consistency.
        </p>
      </div>
    </div>
  );
}
 
