"use client"
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {PopoverContent , Popover, PopoverTrigger } from '@/components/ui/popover';
import { Switch } from '@/components/ui/switch';
import { Settings, X } from 'lucide-react'
import React, { useState } from 'react';

const SettingsDropdown = () => {
    const [open, setOpen] = useState(false);

    return (
        <Popover onOpenChange={setOpen} open={open}>
            <PopoverTrigger asChild>
                <button className={`w-10 h-10 border bg-white shadow-xs flex items-center justify-center cursor-pointer rounded-full
                ${open ? 'border-black' : ''}    
                `}>
                    <Settings size={18} />
                </button>
            </PopoverTrigger>
            <PopoverContent
                side='bottom'
                className="w-[550px] bg-white rounded-lg p-3 mr-4 mt-2 border shadow-md"
                align="start"
            >
                <div className='flex items-center justify-between pb-3 border-b'>
                    <h3 className='font-semibold text-[17px]'>Meeting Notifications</h3>
                    <button onClick={() => setOpen(false)} className='cursor-pointer'>
                        <X size={20} />
                    </button>
                </div>
                <div className='flex items-center justify-between py-3 border-b text-sm'>
                    <div>
                        <h6 className='font-semibold'>Meeting Detail</h6>
                        <p className='text-[13px] text-gray-500'>Customers will receive a notification once the appointment is booked</p>
                    </div>
                    <div>
                        <Switch size={'sm'} defaultChecked />
                    </div>
                </div>
                <div className='py-3 border-b'>
                    <div className='flex items-center justify-between text-sm'>
                        <div>
                            <h6 className='font-semibold'>Confirmation request</h6>
                            <p className='text-[13px] text-gray-500'>Send reminders to customers to confirm their participation in the meeting</p>
                        </div>
                        <div>
                            <Switch size={'sm'} defaultChecked />
                        </div>
                    </div>
                    <div className='mt-6 flex items-center gap-6'>
                        <h6 className='font-medium text-[13px]'>Hours Before meeting</h6>
                        <div className='border flex items-center justify-between rounded-md px-3 py-1'>
                            <Input
                                type="number"
                                className="w-[35px] h-fit border-none outline-none shadow-none 
                                focus-visible:ring-0 focus-visible:outline-none 
                                [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none 
                                [&::-webkit-inner-spin-button]:appearance-none p-0"
                                defaultValue={24}
                                min={1}
                                max={24}
                                maxLength={2}
                            />
                            <p className='text-gray-500 text-sm '>hrs</p>
                        </div>
                    </div>
                </div>
                <div className='py-3 border-b'>
                    <div className='flex items-center justify-between text-sm'>
                        <div>
                            <h6 className='font-semibold'>Meeting Reminder</h6>
                            <p className='text-[13px] text-gray-500'>Send automatic notifications to remind customers of their meetings</p>
                        </div>
                        <div>
                            <Switch size={'sm'} defaultChecked />
                        </div>
                    </div>
                    <div className='mt-6 flex items-center gap-6'>
                        <h6 className='font-medium text-[13px]'>Hours Before meeting</h6>
                        <div className='border flex items-center justify-between rounded-md px-3 py-1'>
                            <Input
                                type="number"
                                className="w-[35px] h-fit border-none outline-none shadow-none 
                                focus-visible:ring-0 focus-visible:outline-none 
                                [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none 
                                [&::-webkit-inner-spin-button]:appearance-none p-0"
                                defaultValue={24}
                                min={1}
                                max={24}
                                maxLength={2}
                            />
                            <p className='text-gray-500 text-sm '>hrs</p>
                        </div>
                    </div>
                </div>
                <div className='flex items-center justify-between w-full mt-6'>
                        <Button
                            variant='outline'
                            className='py-5 px-10 border-black cursor-pointer'
                            onClick={() => setOpen(false)}
                        >
                            Undo Changes
                        </Button>
                        <Button
                            className='py-5 px-10 cursor-pointer'
                            onClick={() => setOpen(false)}
                        >
                            Save Changes
                        </Button>
                    </div>

            </PopoverContent>
        </Popover >
    )
}

export default SettingsDropdown