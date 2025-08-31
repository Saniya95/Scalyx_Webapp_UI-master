import { Search } from "lucide-react";
import React from "react";

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    icon?: React.ReactNode;
}

const SearchInput = ({ icon, placeholder = "Search...", ...props }: SearchInputProps) => {
    return (
        <div className="relative w-full border text-sm flex rounded-full py-2.5 px-4 focus-within:border-black">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4">
                {icon || <Search className="w-4 h-4" />}
            </span>
            <input
                placeholder={placeholder}
                className="pl-6 w-full border-none outline-none bg-transparent"
                {...props}
            />
        </div>
    );
};

export default SearchInput;
