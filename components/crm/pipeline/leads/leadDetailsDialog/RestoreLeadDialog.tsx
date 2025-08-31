import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { X } from "lucide-react"
import { ReactNode } from "react"

interface LeadRestoreDialogProps {
    trigger : ReactNode
}

const LeadRestoreDialog = ({ trigger } : LeadRestoreDialogProps ) => {
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                {trigger}
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-gray-50 p-0 rounded-lg">
                <div className="w-full bg-white py-2 px-3 shadow-sm rounded-t-lg flex items-center justify-between">
                    <AlertDialogTitle className="w-fit">Restore Lead</AlertDialogTitle>
                    <AlertDialogCancel className="w-fit">
                        <X />
                    </AlertDialogCancel>
                </div>

                <div className="bg-white rounded-lg p-4 mx-4 border ">
                    <p className="font-medium text-[15px]">Are you sure you want to restore lead ID129458?</p>
                    <span className="text-[13px] text-gray-500">Lead ID129458 will be activated</span>
                </div>

                <div className="flex items-center justify-between p-4">
                    <AlertDialogCancel className="border border-black px-8 py-4">
                        Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction className="px-12 py-5">
                        Restore Lead
                    </AlertDialogAction>
                </div>
            </AlertDialogContent>
        </AlertDialog>
    )
}


export default LeadRestoreDialog;