"use client";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

import Image from "next/image";
import { toAbsoluteUrl } from "@/lib/helpers";

interface Template {
    id: string;
    name: string;
    image: string
}

interface TemplateSelectorProps {
    templates: Template[];
    selectedTemplateId: string;
    onTemplateSelect: (templateId: string) => void;
}

const TemplateSelector = ({ 
    templates, 
    selectedTemplateId, 
    onTemplateSelect 
}: TemplateSelectorProps) => {
    const [open, setOpen] = useState(false);
    const popupRef = useRef<HTMLDivElement>(null);

    return (
        <div className="flex-1 flex items-center gap-3 w-full">
            <label className="text-sm font-medium w-[70px] text-gray-700">Template: </label>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="flex-1 justify-between font-normal"
                    >
                        {selectedTemplateId
                            ? templates.find((t) => t.id === selectedTemplateId)?.name
                            : "Select a template"}
                        <Image
                        src={toAbsoluteUrl(`/media/app/crm/arrowUpDown.svg`)}
                        width={9}
                        height={9}
                        className=""
                        alt={'Arrow'}
                        />
                    </Button>
                </PopoverTrigger>
                <PopoverContent 
                align="start"
                className="w-[600px] max-h-[400px] overflow-y-auto bg-gray-50 p-2" 
                ref={popupRef}
                >
                    <div className="w-full grid grid-cols-3 gap-4">
                        {
                            templates?.map(item => (
                                <div 
                                key={item.id} 
                                className="bg-white rounded-lg p-2 flex flex-col items-center gap-2 cursor-pointer border hover:border-gray-500"
                                onClick={() => {
                                    onTemplateSelect(item.id);
                                    setOpen(false)
                                }}
                                >
                                    <div className="flex-1 bg-gray-50 flex items-center justify-center p-4">
                                        <Image
                                        src={toAbsoluteUrl(`/media/app/crm/templates/${item.image}`)}
                                        width={100}
                                        height={150}
                                        className="object-contain"
                                        alt={item.name}
                                        />
                                    </div>
                                    <p className="text-[13px] font-medium">
                                        {item.name}
                                    </p>
                                </div>
                            ))
                        }
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    );
};

export default TemplateSelector;



