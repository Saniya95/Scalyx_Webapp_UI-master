

export default function PipelineReportCard() {
  return (
    <div className="flex-1 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h3 className="text-base font-semibold">Pipeline Report</h3>
          <span className="text-xs font-medium text-white bg-green-700 px-2 py-1 rounded-full">
            Good
          </span>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-10">
        <div className="flex-1 space-y-2 text-[13px] text-gray-700">
          {
            [
              { label: "Sale Total", value: "$100,000" },
              { label: "Conversion Rate", value: "20%" },
              { label: "Deal Velocity", value: "41.6 / day" },
              { label: "Average Deal Size", value: "$2,000" },
            ].map((item,idx) => (
              <div key={idx} className="flex items-center justify-between">
                <p>{item.label}:</p>
                <p className="font-semibold">{item.value}</p>
              </div>
            ))
          }
        </div>
        <div className="flex-1 flex items-end gap-6 justify-between">
          {[
            { label: "New", value: 100 },
            { label: "Contact", value: 72 },
            { label: "Proposal", value: 59 },
            { label: "Negotiation", value: 48 },
            { label: "Payment", value: 20 },
          ].map((stage) => (
            <div key={stage.label} className="flex flex-col items-center gap-1">
              <span className="text-xs">{stage.value}%</span>
              <div
                className="w-10 bg-[#87B9C2] rounded-t-md rounded-b-sm"
                style={{ height: `${stage.value * 1}px` }}
              ></div>
              <span className="text-xs">{stage.label}</span>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
