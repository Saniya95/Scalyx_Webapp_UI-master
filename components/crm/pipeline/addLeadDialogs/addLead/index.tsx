"use client";

import {
    Dialog,
    DialogBody,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useAddLeadContext } from "@/components/crm/context/useAddLeadContext";
import ChooseProduct from "./ChooseProduct";
import CustomerInfo from "./CustomerInfo";

interface AddLeadDialogProps {
    open: boolean;
    onClose: () => void;
    onRespond: () => void;
}

const AddLeadDialog = ({ open, onClose, onRespond  }: AddLeadDialogProps) => {
    const { dialogMode } = useAddLeadContext();

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent showCloseButton={false} className="max-w-[800px] !p-0 bg-gray-50">
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">
                            {
                                dialogMode === 'new'
                                ?
                                    'Add Lead'
                                : 
                                    'Edit Lead'
                            }
                        </span>
                        <button
                            className="text-gray-500 hover:text-gray-900 dark:hover:text-white focus:outline-none cursor-pointer"
                            aria-label="Close dialog"
                            onClick={() => onClose()}
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </DialogTitle>
                </DialogHeader>

                <DialogBody className="p-4 pt-0">
                    <div className="max-h-[500px] overflow-y-auto">
                        <div>
                            <ChooseProduct />
                        </div>
                        <div className="mt-4">
                            <CustomerInfo />
                        </div>
                    </div>
                    
                    <div className='flex items-center justify-between w-full mt-6'>
                        <Button
                            variant='outline'
                            className='py-5 px-10 border-black cursor-pointer'
                            onClick={() => onClose()}
                        >
                            Close
                        </Button>
                        {
                            <Button
                            className='py-5 px-10 cursor-pointer'
                            onClick={onRespond}
                            >
                                Respond
                            </Button>
                        }
                    </div>
                </DialogBody>
            </DialogContent>
        </Dialog>
    );
}

export default AddLeadDialog;