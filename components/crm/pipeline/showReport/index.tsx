"use client";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import PipelineReportCard from "./PipelineReportCard";
import ProgressUpdateCard from "./ProgressUpdateCard";

export default function ShowReport() {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="report">
        <div className="flex items-center justify-between">
          <AccordionTrigger>Show Report</AccordionTrigger>
          <h6 className="flex items-center gap-2 text-sm">
            <span className="font-semibold">Commision Earned:</span>
            <span>$56,980.00</span>
          </h6>
        </div>
        <AccordionContent>
          <div className="flex flex-col xl:flex-row gap-4">
            <div className="flex-[0.65]">
              <PipelineReportCard />
            </div>
            <div className="flex-[0.35]">
              <ProgressUpdateCard />
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
