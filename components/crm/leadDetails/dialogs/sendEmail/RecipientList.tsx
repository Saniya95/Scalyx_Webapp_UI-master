"use client";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";

interface Recipient {
    id: string;
    name: string;
    email: string;
}

interface RecipientListProps {
    recipients: Recipient[];
    onRemoveRecipient: (id: string) => void;
    onAddRecipient: (recipient: Recipient) => void;
}

const RecipientList = ({ 
    recipients, 
    onRemoveRecipient, 
    onAddRecipient 
}: RecipientListProps) => {
    const [inputValue, setInputValue] = useState("");

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && inputValue.trim()) {
            // Simple email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(inputValue)) {
                const newRecipient: Recipient = {
                    id: Date.now().toString(),
                    name: inputValue.split("@")[0], // Use the part before @ as name
                    email: inputValue,
                };
                onAddRecipient(newRecipient);
                setInputValue("");
            }
        }
    };

    return (
        <div className="flex items-center gap-3">
            <label className="text-sm font-medium w-[70px] text-gray-700">To:</label>
            <div className="flex flex-wrap gap-2 p-2 w-full border rounded-md min-h-[42px]">
                {recipients.map((recipient) => (
                    <Badge
                        key={recipient.id}
                        variant="secondary"
                        className="px-3 py-1 flex items-center gap-1"
                    >
                        <span>{recipient.name}</span> 
                        <span className="text-gray-500 ">({recipient.email})</span>
                        <button
                            onClick={() => onRemoveRecipient(recipient.id)}
                            className="ml-1 rounded-full hover:bg-gray-200"
                        >
                            <X className="h-3 w-3" />
                        </button>
                    </Badge>
                ))}
                <Input
                    placeholder="Add recipient..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 min-w-[200px] border-0 shadow-none focus-visible:ring-0 p-0 h-auto"
                />
            </div>
        </div>
    );
};

export default RecipientList;