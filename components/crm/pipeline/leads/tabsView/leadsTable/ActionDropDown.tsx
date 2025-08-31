import * as React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CornerUpRight,
  EllipsisVertical,
} from "lucide-react";

const moveToSubMenus = ["Contact", "Proposal", "Negotiation", "Payment"];

const ActionDropdown = () => {
  const [showMoveTo, setShowMoveTo] = React.useState(false);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="cursor-pointer">
          <EllipsisVertical size={20} />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-[200px] p-0 overflow-hidden" align="end">
        <DropdownMenuItem className="rounded-none py-2.5 px-3">
          <ArrowRight size={14} />
          <span>Move to Next Step</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          className="flex items-center justify-between rounded-none py-2.5 px-3 cursor-pointer"
          onSelect={(e) => {
            e.preventDefault();
            setShowMoveTo((prev) => !prev);
          }}
        >
          <div className="flex items-center gap-2.5">
            <CornerUpRight size={14} />
            <p>Move to</p>
          </div>
          {showMoveTo ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </DropdownMenuItem>

        <div
          className={`transition-all duration-300 ease-in-out overflow-hidden`}
          style={{
            maxHeight: showMoveTo ? `${moveToSubMenus.length * 40}px` : "0px",
            opacity: showMoveTo ? 1 : 0,
          }}
        >
          {moveToSubMenus.map((item) => (
            <DropdownMenuItem
              key={item}
              className="pl-3 py-2.5 rounded-none"
            >
              {item}
            </DropdownMenuItem>
          ))}
        </div>

        <DropdownMenuItem className="text-red-600 focus:text-red-600 focus:bg-red-50 rounded-none py-2.5 px-3">
          Mark as Dead Lead
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}


export default ActionDropdown