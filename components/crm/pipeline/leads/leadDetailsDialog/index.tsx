"use client"
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Dispatch , SetStateAction } from "react"
import { X } from "lucide-react";
import React from "react"
import LeadLeftInfo from "./LeadLeftInfo"
import LeadRightInfo from "./LeadRightInfo"
import LeadRestoreDialog from "./RestoreLeadDialog";

type LeadDetailsDialogProps = {
    open : boolean,
    setOpen: Dispatch<SetStateAction<boolean>>
}

export function LeadDetailsDialog({ open , setOpen }: LeadDetailsDialogProps) {

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent 
            showCloseButton={false} 
            className="max-w-[900px] w-full max-h-[90vh] overflow-y-auto rounded-lg bg-gray-50 dark:bg-gray-900 shadow-lg p-0"
            >
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4">
                    <DialogTitle className="flex justify-between items-center">
                        <span>Lead Details</span>
                        <button
                            className="text-gray-500 hover:text-gray-900 dark:hover:text-white focus:outline-none"
                            aria-label="Close dialog"
                            onClick={() => setOpen(false)}
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </DialogTitle>
                </DialogHeader>

                <div className="px-4 flex gap-4 ">
                    <div className="flex-[0.45]">
                        <LeadLeftInfo />
                    </div>

                    <div className="flex-[0.55]">
                        <LeadRightInfo />
                    </div>
                </div>

                <DialogFooter className="px-4 mt-2 mb-4 flex justify-end space-x-4">
                    <button
                        onClick={() => setOpen(false)}
                        className="border border-gray-300 dark:border-gray-600 rounded-md px-4 py-2 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none"
                    >
                        Close
                    </button>
                    <LeadRestoreDialog 
                    trigger={
                        <button
                        // onClick={() => alert("Restore Lead action clicked")}
                        className="bg-green-600 text-white rounded-md px-5 py-2 text-sm font-semibold hover:bg-green-700 focus:outline-none cursor-pointer"
                        >
                            Restore Lead
                        </button>
                    }
                    />
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}



export default LeadDetailsDialog;
