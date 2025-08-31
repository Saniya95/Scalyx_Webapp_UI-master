import React from "react";
import { Camera } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import CustomerForm from "./CustomerForm";
import { CustomerNotFound } from "./CustomerNotFound";


const CustomerInfo = () => {

    return (
        <div className="p-4 rounded-xl shadow-sm bg-white space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-[#22223B] font-medium">Client</h2>
                <CustomerNotFound 
                trigger={
                    <button
                        className="flex items-center gap-2 cursor-pointer border-none shadow-none"
                    >
                        <Camera size={20} color='black' />
                        <span className="text-sm font-normal">Scan Business Card</span>
                    </button>
                }
                />
            </div>
            <div>
                <CustomerForm />
            </div>
            <hr />
            <div>
                <h2 className="text-[#22223B] font-medium mb-4">Contact Method</h2>
                <div className="flex items-center gap-10">
                    <div className="flex items-center gap-2">
                        <Checkbox id="email" />
                        <Label htmlFor="email">Email</Label>
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox id="phone" />
                        <Label htmlFor="phone">Phone</Label>
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox id="sms" />
                        <Label htmlFor="sms">SMS</Label>
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox id="whatsapp" />
                        <Label htmlFor="whatsapp">WhatsApp</Label>
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox id="chatbot" />
                        <Label htmlFor="chatbot">Chatbot</Label>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerInfo;