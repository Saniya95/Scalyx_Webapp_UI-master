import { useState } from "react";
import Image from "next/image";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

interface CategoryOption {
    value: string;
    label: string;
}

interface ActionToolbarProps {
    defaultCategory?: string;
    onLike?: () => void;
    onDislike?: () => void;
    onCategoryChange?: (value: string) => void;
    onRefresh?: () => void;
    categories: CategoryOption[]
}


export default function ActionToolbar({
    defaultCategory = "business",
    onLike,
    onDislike,
    onCategoryChange,
    onRefresh,
    categories
}: ActionToolbarProps) {
    const [category, setCategory] = useState<string>(defaultCategory);

    const handleCategoryChange = (val: string) => {
        setCategory(val);
        onCategoryChange?.(val);
    };

    return (
        <>
            <div
                className="w-8 h-8 border border-black flex items-center justify-center cursor-pointer rounded-full hover:scale-[1.05] duration-200 ease-in"
                onClick={onLike}
            >
                <Image src="/media/app/crm/like.svg" alt="Like" width={16} height={16} />
            </div>

            <div
                className="w-8 h-8 border border-black flex items-center justify-center cursor-pointer rounded-full hover:scale-[1.05] duration-200 ease-in"
                onClick={onDislike}
            >
                <Image src="/media/app/crm/dislike.svg" alt="Dislike" width={16} height={16} />
            </div>

            <div className="bg-white shadow-lg border rounded-full flex items-center justify-between gap-3 w-fit text-black">
                <Select value={category} onValueChange={handleCategoryChange}>
                    <SelectTrigger className="bg-transparent shadow-none border-none outline-none p-0 pl-4 w-fit text-black cursor-pointer">
                        <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent className="cursor-pointer">
                        {categories.map((c) => (
                            <SelectItem key={c.value} value={c.value} className="cursor-pointer">
                                {c.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <div
                    className="bg-black rounded-full w-fit h-full p-2 scale-115 cursor-pointer group"
                    onClick={onRefresh}
                >
                    <Image
                        src="/media/app/crm/refresh.svg"
                        alt="Refresh"
                        width={14}
                        height={14}
                        className="group-hover:rotate-360 duration-300 ease-in-out"
                    />
                </div>
            </div>
        </>
    );
}
