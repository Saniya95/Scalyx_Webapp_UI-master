"use client"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { CircleQuestionMark } from 'lucide-react'
import React, { useState } from 'react';

const statuses = [
    {
        label: 'Video Meeting',
        color: '#D3EFFF'
    },
    {
        label: 'In-store Meeting',
        color: '#E2ECD2'
    },
    {
        label: 'Phone Call',
        color: '#FDEECD'
    },
    {
        label: 'Completed',
        color: '#F2F6F6'
    },
    {
        label: 'No Show / Declined',
        color: '#FDE6E4'
    }
]

const StatusDropdown = () => {
    const [open, setOpen] = useState(false)


    return (
        <DropdownMenu onOpenChange={setOpen}>
            <DropdownMenuTrigger asChild>
                <button className={`w-10 h-10 border bg-white shadow-xs flex items-center justify-center cursor-pointer rounded-full
                ${open ? 'border-black' : ''}    
                `}>
                    <CircleQuestionMark size={18} />
                </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w p-0 overflow-hidden" align="end">
                {
                    statuses.map((item, index) => (
                        <DropdownMenuItem
                            className="rounded-none py-2.5 px-3 flex items-center gap-3 hover:bg-transparent border-b"
                            key={index}
                        >
                            <div 
                            className={`w-6 h-6 rounded-sm`}
                            style={{
                                backgroundColor: item.color
                            }}
                            />
                            <p>
                                {item.label}
                            </p>
                        </DropdownMenuItem>
                    ))
                }
            </DropdownMenuContent>
        </DropdownMenu >
    )
}

export default StatusDropdown