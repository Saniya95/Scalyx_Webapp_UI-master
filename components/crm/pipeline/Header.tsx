"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useAddLeadContext } from "../context/useAddLeadContext";

export default function PipelineHeader() {
  const { setActiveDialog , setDialogMode } = useAddLeadContext();

  return (
    <header className="flex items-center justify-between py-4 border-b border-gray-200">
      <h1 className="text-lg font-semibold text-gray-900">
        Sales Pipeline Tracking
      </h1>

      <div className="flex items-center gap-4">

        <Button
          className="bg-[#1A1A1A] text-white px-5 py-5 rounded-lg hover:bg- cursor-pointer"
          onClick={() => {
            setDialogMode('new');
            setActiveDialog('add-lead');
          }}
        >
          <Plus size={15} />
          <span>Add Lead</span>
        </Button>
        <Select defaultValue="30">
          <SelectTrigger className="w-36 py-5 text-sm">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="30">Past 30 days</SelectItem>
            <SelectItem value="45">Past 45 days</SelectItem>
            <SelectItem value="60">Past 60 days</SelectItem>
            <SelectItem value="120">Past 4 months</SelectItem>
            <SelectItem value="180">Past 6 months</SelectItem>
            <SelectItem value="year">Last 1 year</SelectItem>
          </SelectContent>
        </Select>
        <Link
          href='/crm/pipeline/meetings'
          className={cn(
            "flex items-center justify-center w-10 h-10 rounded-full border  transition bg-white shadow-sm cursor-pointer"
          )}
          aria-label="Open Meetings"
        >
          <Calendar className="w-5 h-5 text-gray-600" />
        </Link>
      </div>
    </header>
  );
}
