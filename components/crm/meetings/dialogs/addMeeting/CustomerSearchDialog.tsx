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
import { useState } from "react";
import SearchInput from "@/components/shared/SearchInput";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";


interface UserDetails {
    name: string;
    email: string;
    phone: string;
    loyaltyNumber: string;
}

const dummyUsers : UserDetails[] = [
  { name: "Alice Johnson", email: "alice@example.com", phone: "123-456-7890", loyaltyNumber: "L123" },
  { name: "Bob Smith", email: "bob@example.com", phone: "987-654-3210", loyaltyNumber: "L124" },
  { name: "Charlie Brown", email: "charlie@example.com", phone: "555-123-4567", loyaltyNumber: "L125" },
  { name: "Diana Prince", email: "diana@example.com", phone: "444-222-1111", loyaltyNumber: "L126" },
  { name: "Ethan Hunt", email: "ethan@example.com", phone: "222-333-4444", loyaltyNumber: "L127" },
  { name: "Fiona Gallagher", email: "fiona@example.com", phone: "111-222-3333", loyaltyNumber: "L128" },
  { name: "George Miller", email: "george@example.com", phone: "333-444-5555", loyaltyNumber: "L129" },
  { name: "Hannah Davis", email: "hannah@example.com", phone: "666-777-8888", loyaltyNumber: "L130" },
  { name: "Ian Wright", email: "ian@example.com", phone: "777-888-9999", loyaltyNumber: "L131" },
  { name: "Julia Roberts", email: "julia@example.com", phone: "888-999-0000", loyaltyNumber: "L132" },
  { name: "Kevin Hart", email: "kevin@example.com", phone: "999-000-1111", loyaltyNumber: "L133" },
  { name: "Laura Palmer", email: "laura@example.com", phone: "000-111-2222", loyaltyNumber: "L134" },
  { name: "Michael Scott", email: "michael@example.com", phone: "123-321-4567", loyaltyNumber: "L135" },
  { name: "Nina Williams", email: "nina@example.com", phone: "321-654-9870", loyaltyNumber: "L136" },
  { name: "Oscar Isaac", email: "oscar@example.com", phone: "147-258-3690", loyaltyNumber: "L137" },
  { name: "Pam Beesly", email: "pam@example.com", phone: "369-258-1470", loyaltyNumber: "L138" },
  { name: "Quincy Adams", email: "quincy@example.com", phone: "741-852-9630", loyaltyNumber: "L139" },
  { name: "Rachel Green", email: "rachel@example.com", phone: "852-963-7410", loyaltyNumber: "L140" },
  { name: "Sam Wilson", email: "sam@example.com", phone: "963-741-8520", loyaltyNumber: "L141" },
  { name: "Tina Turner", email: "tina@example.com", phone: "159-357-9510", loyaltyNumber: "L142" },
];


interface CustomerDialogSearchProps {
    open: boolean;
    onClose: () => void;
    onChoose: (user: UserDetails) => void
}


const CustomerDialogSearch = ({ open, onClose, onChoose }: CustomerDialogSearchProps) => {
    const [selectedUser, setSelectedUser] = useState<UserDetails | null>(null)

    return (
         <Dialog open={open} onOpenChange={onClose}>
            <DialogContent
                showCloseButton={false}
                className="max-w-[900px] !p-0 bg-gray-50"
            >
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">
                            Find Customer by Name
                        </span>
                        <button
                            className="text-gray-500 hover:text-gray-900 dark:hover:text-white focus:outline-none cursor-pointer"
                            aria-label="Close dialog"
                            onClick={onClose}
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </DialogTitle>
                </DialogHeader>
                <DialogBody className="p-4 pt-0 max-h-[500px] overflow-y-auto">
                    <div className="bg-white p-4 rounded-lg border">
                        <SearchInput />
                        <div className="max-h-[400px] overflow-y-auto">
                            <div className="grid grid-cols-[50px_1fr_1fr_1fr_1fr] text-sm font-semibold pb-2 border-b py-4 ">
                                <span></span>
                                <span>Name</span>
                                <span>Email</span>
                                <span>Phone</span>
                                <span>Loyalty</span>
                            </div>

                            <RadioGroup
                                value={selectedUser?.email || ""}
                                onValueChange={(val) => {
                                    const u = dummyUsers.find((x) => x.email === val);
                                    if (u) setSelectedUser(u);
                                }}
                            >
                                {dummyUsers.map((u, idx) => (
                                    <div
                                        key={idx}
                                        className={`grid grid-cols-[50px_1fr_1fr_1fr_1fr] hover:bg-gray-100 cursor-pointer 
                                        text-sm items-center py-2  
                                        `}
                                        onClick={() => setSelectedUser(u)}
                                    >
                                        <RadioGroupItem
                                            value={u.email}
                                            id={`user-${idx}`}
                                            checked={selectedUser?.email === u.email}
                                            className="mx-auto"
                                        />
                                        <span>{u.name}</span>
                                        <span>{u.email}</span>
                                        <span>{u.phone}</span>
                                        <span>{u.loyaltyNumber}</span>
                                    </div>
                                ))}
                            </RadioGroup>
                        </div>
                    </div>
                </DialogBody>
                <div className="flex items-center justify-between w-full mt-6 p-4">
                    <Button
                        variant="outline"
                        className="py-5 px-10 border-black cursor-pointer"
                        onClick={onClose}
                    >
                        Cancel
                    </Button>
                    <Button
                        className="py-5 px-10 cursor-pointer"
                        onClick={() => {
                            if (selectedUser) {
                                onChoose(selectedUser)
                            }
                        }}
                    >
                        Choose
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default CustomerDialogSearch;
