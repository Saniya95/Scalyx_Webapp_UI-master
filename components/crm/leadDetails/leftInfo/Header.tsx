import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Header = () => {
    return (
        <div className='flex items-center justify-between border-b text-sm pb-2'>
            <p className='flex items-center gap-1.5'>
                <span className='font-semibold'>Sales probability:</span>
                <span className='text-green-600'>50%</span>
            </p>
            <div className='flex items-center gap-1.5'>
                <p className='font-semibold'>Status:</p>
                <Select defaultValue="new">
                    <SelectTrigger className=" shadow-none border-none outline-none p-0">
                        <SelectValue placeholder="New" />
                    </SelectTrigger>
                    <SelectContent className='bg-white'>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="contact">Contact</SelectItem>
                        <SelectItem value="proposal">Proposal</SelectItem>
                        <SelectItem value="negotiation">Negotiation</SelectItem>
                        <SelectItem value="payment">Payment</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    )
}

export default Header