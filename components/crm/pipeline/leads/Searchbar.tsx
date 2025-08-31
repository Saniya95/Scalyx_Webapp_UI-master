"use client";

import { Search , Menu } from "lucide-react";
import { ViewMode } from ".";
import { Dispatch, SetStateAction } from "react";

interface SearchBarProps {
    viewMode : ViewMode
    setViewMode : Dispatch<SetStateAction<ViewMode>>
}

export default function SearchBar({ setViewMode , viewMode } : SearchBarProps ) {
    return (
        <div className="flex items-center justify-between gap-4 mb-4">
            {/* Search Input */}
            <div className="relative  w-full border text-sm flex rounded-full py-2.5 px-4 focus-within:border-black">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 " />
                <input
                    placeholder="Search lead"
                    className="pl-6 w-full border-none outline-none"
                />
            </div>

            <div className="flex items-center gap-2">
                <button 
                className={`p-2 rounded shadow-sm border cursor-pointer
                    ${viewMode === 'table' ? 'bg-black text-white' : 'text-gray-700'}
                `}
                onClick={() => setViewMode('table')}
                >
                    <Menu className="w-5 h-5" />
                </button>
                <button 
                className={`p-2 rounded shadow-sm border cursor-pointer
                    ${viewMode === 'kanban' ? 'bg-black text-white' : 'text-gray-700'}
                `}
                onClick={() => setViewMode('kanban')}
                >
                    <Menu className="w-5 h-5 rotate-270" />
                </button>
            </div>
        </div>
    );
}
