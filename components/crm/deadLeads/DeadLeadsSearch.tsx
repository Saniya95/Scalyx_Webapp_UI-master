import { Search } from 'lucide-react'
import React from 'react'

const DeadLeadsSearch = () => {
    return (
        <div className="relative w-full border text-sm flex rounded-full py-2.5 px-4 focus-within:border-black">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 " />
            <input
                placeholder="Search lead"
                className="pl-6 w-full border-none outline-none"
            />
        </div>
    )
}

export default DeadLeadsSearch