import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useAddLeadContext } from "@/components/crm/context/useAddLeadContext";
import { X } from "lucide-react";
import React from "react";

interface Props {
    trigger : React.ReactNode
}

export function CustomerNotFound({ trigger }: Props) {
    const { setActiveDialog , setDialogMode } = useAddLeadContext();

    const onAddCustomer = () => {
        setDialogMode('new')
        setActiveDialog('add-customer');
    }

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                {trigger}
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-gray-50 p-0 rounded-lg">
                <div className="w-full bg-white py-2 px-3 shadow-sm rounded-t-lg flex items-center justify-between">
                    <AlertDialogTitle className="w-fit">Delete Meeting</AlertDialogTitle>
                    <AlertDialogCancel className="w-fit cursor-pointer">
                        <X />
                    </AlertDialogCancel>
                </div>

                <div className="bg-white rounded-lg p-4 mx-4 border ">
                    <p className="font-medium text-[15px]">Do you want to create a new customer?</p>
                    <span className="text-[13px] text-gray-500">Add a new customer profile to database</span>
                </div>

                <div className="flex items-center justify-between p-4">
                    <AlertDialogCancel className="border border-black px-8 py-4 cursor-pointer">
                        Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction 
                    className="px-12 py-5 cursor-pointer"
                    onClick={onAddCustomer}
                    >
                        Create New Customer
                    </AlertDialogAction>
                </div>
            </AlertDialogContent>
        </AlertDialog>
    );
}