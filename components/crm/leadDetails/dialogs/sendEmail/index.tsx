"use client";
import { useState } from "react";
import {
    Dialog,
    DialogBody,
    DialogContent,
    DialogHeader,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import Header from "./Header";
import TemplateSelector from "./TemplateSelector";
import RecipientList from "./RecipientList";
import EmailFooter from "./Footer";
import { Input } from "@/components/ui/input";
import TextEditor from "./textEditor";
import ActionToolbar from "../shared/ActionToolbar";

interface Recipient {
    id: string;
    name: string;
    email: string;
}

interface Template {
    id: string;
    name: string;
    image: string
}

interface CategoryOption {
    label: string
    value: string
}

const categories: CategoryOption[] = [
    { value: "business", label: "Business" },
    { value: "payment", label: "Payment" },
    { value: "proposal", label: "Proposal" },
    { value: "negotiation", label: "Negotiation" },
];

interface SendEmailProps {
    open: boolean;
    onClose: () => void;
    onSend: () => void;
}

const SendEmail = ({ open, onClose, onSend }: SendEmailProps) => {
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [recipients, setRecipients] = useState<Recipient[]>([
        { id: "1", name: "Mike Johnson", email: "mikejho@gmail.com" },
    ]);

    const [sender, setSender] = useState("Andy Cooper (andy@gmail.com)");
    const [subject, setSubject] = useState("Memories, Moments Ring");
    const [, setEmailBody] = useState('');
    const [includeProducts, setIncludeProducts] = useState(true);
    const [selectedTemplate, setSelectedTemplate] = useState<string>("");

    const templates: Template[] = [
        { id: "1", name: "Standard", image: '1.png' },
        { id: "2", name: "2 Column Text", image: '2.png' },
        { id: "3", name: "2 Column", image: '3.png' },
        { id: "4", name: "Abandoned Card", image: '4.png' },
        { id: "5", name: "2 Columns Reverse", image: '5.png' },
        { id: "6", name: "3 Columns Reverse", image: '6.png' },
        { id: "7", name: "Standard", image: '6.png' },
        { id: "8", name: "Standard", image: '6.png' },
        { id: "9", name: "Standard", image: '6.png' },
    ];

    const removeRecipient = (id: string) => {
        setRecipients(recipients.filter((recipient) => recipient.id !== id));
    };

    const addRecipient = (recipient: Recipient) => {
        setRecipients([...recipients, recipient]);
    };

    const toggleFullscreen = () => {
        setIsFullscreen(!isFullscreen);
    };



    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent
                className={cn(
                    "bg-gray-50 rounded-lg shadow-lg border flex flex-col overflow-hidden duration-300 ease-in-out p-0",
                    isFullscreen
                        ? "max-w-[95vw]  h-[95vh]"
                        : "w-[800px] h-[600px] max-w-[90vw] max-h-[90vh]"
                )}
                showCloseButton={false}
            >
                <DialogHeader className="bg-white border-b shadow-sm py-4 px-4 rounded-t-lg">
                    <Header
                        toggleFullscreen={toggleFullscreen}
                        onClose={onClose}
                        isFullscreen={isFullscreen}
                    />
                </DialogHeader>
                <DialogBody className="p-4 pt-0 overflow-y-auto">
                    <div className={`bg-white rounded-lg  overflow-y-auto p-4 space-y-5
                        ${isFullscreen ? 'h-full' : 'max-h-[400px]'}
                        `}>
                        <TemplateSelector
                            templates={templates}
                            selectedTemplateId={selectedTemplate}
                            onTemplateSelect={setSelectedTemplate}
                        />
                        <RecipientList
                            recipients={recipients}
                            onRemoveRecipient={removeRecipient}
                            onAddRecipient={addRecipient}
                        />
                        {/* From Field */}
                        <div className="flex items-center gap-3">
                            <label className="text-sm font-medium w-[70px] text-gray-700">From: </label>
                            <Input
                                value={sender}
                                onChange={(e) => setSender(e.target.value)}
                            />
                        </div>

                        {/* Subject Field */}
                        <div className="flex items-center gap-3">
                            <label className="text-sm font-medium w-[70px] text-gray-700">Subject: </label>
                            <Input
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                placeholder="Enter subject"
                            />
                        </div>
                        <TextEditor
                            onContentChange={setEmailBody}
                        />
                    <div className="flex items-center gap-3 justify-end mt-4 mb-2">
                        <ActionToolbar
                            defaultCategory="business"
                            categories={categories}
                            onLike={() => ''}
                            onDislike={() => ''}
                            onCategoryChange={() => ''}
                            onRefresh={() => ''}
                        />
                    </div>
                    </div>

                </DialogBody>
                <EmailFooter
                    includeProducts={includeProducts}
                    onIncludeProductsChange={setIncludeProducts}
                    onClose={onClose}
                    onSend={onSend}
                />
            </DialogContent>
        </Dialog>
    );
};

export default SendEmail;