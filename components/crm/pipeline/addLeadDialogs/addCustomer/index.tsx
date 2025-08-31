"use client";

import React, { useState } from "react";
import {
    Dialog,
    DialogBody,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useAddLeadContext } from "@/components/crm/context/useAddLeadContext";
import CountrySelect from "./CountrySelect";

const countries = [
    { name: "USA", flag: 'united-states.svg' },
    { name: "UK", flag: 'uk.svg' },
    { name: "China", flag: 'china.svg' },
    { name: "Japan", flag: 'japan.svg' },
];

interface Props {
    open: boolean;
    onClose: () => void;
}

const AddCustomerDialog = ({ open, onClose }: Props) => {
    const {
        dialogMode,
        setActiveDialog,
        setForm
    } = useAddLeadContext();

    function formatDate(date: Date | undefined) {
        if (!date) {
            return "";
        }
        return date.toLocaleDateString("en-US", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    }

    function isValidDate(date: Date | undefined) {
        if (!date) {
            return false;
        }
        return !isNaN(date.getTime());
    }

    const [date, setDate] = React.useState<Date | undefined>(
        new Date("2025-06-01")
    );
    const [month, setMonth] = React.useState<Date | undefined>(date);
    const [value, setValue] = React.useState(formatDate(date));

    const [country, setCountry] = useState(countries[0]);


    const onComplete = () => {
        setForm(prev => ({
            ...prev,
            user: {
                name: 'John Doe',
                email: 'john@gmail.com',
                phone: '+874398434',
                loyaltyNumber: 'L234'
            },
            isUserSelectedFromDialog: true
        }));

        setActiveDialog('add-lead');

    }

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent showCloseButton={false} className="max-w-[800px] !p-0 bg-gray-50">
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">
                            {
                                dialogMode === 'edit'
                                    ?
                                    'Edit Customer'
                                    :
                                    'Add Customer'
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
                    <div className="flex flex-col gap-6 bg-white p-4 rounded-lg max-h-[500px] overflow-y-auto border shadow-sm">
                        {/* basic details */}
                        <div className="grid grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="firstName">
                                    First Name
                                </Label>
                                <Input
                                    type="text"
                                    placeholder="Enter first name"
                                    className="h-10 rounded-lg"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="secondName">
                                    Second Name
                                </Label>
                                <Input
                                    type="text"
                                    placeholder="Enter second name"
                                    className="h-10 rounded-lg"
                                />
                            </div>
                        </div>
                        {/* Country popover */}
                        <div className="flex flex-col gap-2">
                            <Label>Country</Label>
                            <div className="flex items-center gap-6">
                                <CountrySelect 
                                countries={countries}
                                selected={country}
                                onSelect={(country) => setCountry(country)}
                                />
                                <div className="flex-2">
                                    <Input
                                        type="phone"
                                        placeholder="Enter phone number"
                                        className="h-10 rounded-lg"
                                    />
                                </div>
                            </div>
                        </div>
                        {/* Birthday */}
                        <div className="flex flex-col gap-3">
                            <Label htmlFor="date" className="px-1">
                                Birthday
                            </Label>
                            <div className="relative flex gap-2 w-2/4">
                                <Input
                                    id="date"
                                    value={value}
                                    placeholder="June 01, 2025"
                                    // className="bg-background pr-10"
                                    className="h-10 rounded-lg"
                                    onChange={(e) => {
                                        const date = new Date(e.target.value);
                                        setValue(e.target.value);
                                        if (isValidDate(date)) {
                                            setDate(date);
                                            setMonth(date);
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === "ArrowDown") {
                                            e.preventDefault();
                                            onClose();
                                        }
                                    }}
                                />
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            id="date-picker"
                                            variant="ghost"
                                            className="absolute top-1/2 right-2 size-6 -translate-y-1/2"
                                        >
                                            <CalendarIcon className="size-3.5" />
                                            <span className="sr-only">Select date</span>
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent
                                        className="w-auto overflow-hidden p-0"
                                        align="end"
                                        alignOffset={-8}
                                        sideOffset={10}
                                    >
                                        <Calendar
                                            mode="single"
                                            selected={date}
                                            captionLayout="dropdown"
                                            month={month}
                                            onMonthChange={setMonth}
                                            onSelect={(date) => {
                                                setDate(date);
                                                setValue(formatDate(date));
                                            }}
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>
                        </div>
                        {/* Contact Method */}
                        <div className="flex flex-col gap-4">
                            <Label>Contact Method</Label>
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <Checkbox id="email" />
                                    <Label className='font-normal' htmlFor="email">Email</Label>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Checkbox id="phone" />
                                    <Label className='font-normal' htmlFor="phone">Phone</Label>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Checkbox id="sms" />
                                    <Label className='font-normal' htmlFor="sms">SMS</Label>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Checkbox id="chatbot" />
                                    <Label className='font-normal' htmlFor="chatbot">Chatbot</Label>
                                </div>
                            </div>
                        </div>
                        {/* loyalty */}
                        <RadioGroup
                            defaultValue="option-one"
                            className="flex flex-col gap-4"
                        >
                            <Label>Get Loyalty Number</Label>
                            <div className="flex items-center gap-4">
                                {/* Option No */}
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem
                                        value="option-one"
                                        id="option-one"
                                    // className="border border-gray-400 rounded-md data-[state=checked]:bg-[#22223B]"
                                    ></RadioGroupItem>
                                    <Label htmlFor="option-one">No</Label>
                                </div>

                                {/* Option Yes */}
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem
                                        value="option-two"
                                        id="option-two"
                                        className="border border-gray-400 rounded-md data-[state=checked]:bg-[#22223B]"
                                    ></RadioGroupItem>
                                    <Label htmlFor="option-two">Yes</Label>
                                </div>
                            </div>
                        </RadioGroup>

                        {/* Address */}
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <Label>Address 1</Label>
                                <div className="flex items-center gap-2">
                                    <Checkbox id="shipping" />
                                    <p className="text-sm">Shipping address</p>
                                </div>
                            </div>
                            <div>
                                <Input type="text" className="h-10 rounded-lg" placeholder="Address 1" />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <Input type="text" className="h-10 rounded-lg" placeholder="Address 2" />
                                </div>
                                <div>
                                    <Input type="text" className="h-10 rounded-lg" placeholder="Address 3" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <Input type="text" className="h-10 rounded-lg" placeholder="Address 4" />
                                </div>
                                <div>
                                    <Input type="text" className="h-10 rounded-lg" placeholder="Address 5" />
                                </div>
                            </div>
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
                                onClick={onComplete}
                            >
                                {
                                    dialogMode === 'new'
                                        ?
                                        'Add Customer'
                                        :
                                        'Save Changes'
                                }
                            </Button>
                        }
                    </div>
                </DialogBody>


            </DialogContent>
        </Dialog>
    );
};

export default AddCustomerDialog;










