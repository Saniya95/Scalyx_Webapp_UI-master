import { Button } from "@/components/ui/button";

export default function ProgressUpdateCard() {
  return (
    <div className="min-h-[220px] flex-1 rounded-xl border border-gray-200 bg-white p-5 shadow-sm pb-7">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold">Progress Update</h3>
        <Button className="flex items-center gap-2 rounded-full px-4 text-xs">
          <span>See Orders</span>
          <span>→</span>
        </Button>

      </div>
      <p className="text-sm text-gray-700 leading-relaxed mt-6">
        15 new customers ordered rings online, boosting pipeline by $1,800.
        10 repeat buyers inquired about bracelets—stock arrives tomorrow.
        5 VIPs engaged with our earring ad on Instagram.
      </p>

    </div>
  );
}
