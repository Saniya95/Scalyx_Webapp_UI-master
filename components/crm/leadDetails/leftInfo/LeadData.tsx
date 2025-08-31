import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { toAbsoluteUrl } from "@/lib/helpers";

const SocialMediaItem = ({ icon, title }: { icon: string; title: string }) => {
    return (
        <button
            className="w-8 h-8 border rounded-full flex items-center hover:scale-[1.1] duration-100 ease-in-out justify-center cursor-pointer"
            title={title}
        >
            <Image
                src={toAbsoluteUrl(`/media/socials/${icon}.svg`)}
                width={14}
                height={14}
                alt={title}
            />
        </button>
    );
};

interface LeadDataProps {
    editMode: boolean;
    responsible?: string;
    customerSource?: string;
    location?: string;
    initialCommunicationMethods?: string[];
    advertisementAccepted?: boolean;
}

const LeadData = ({
    editMode = false,
    responsible = "Andy Cooper",
    customerSource = "Focused on holidays and events to website - Ad ID: 384693",
    location = "Austin, TX",
    initialCommunicationMethods = ["SMS", "Email", "Chatbot", "WhatsApp", "In Store"],
    advertisementAccepted = true,
}: LeadDataProps) => {
    const [communicationMethods, setCommunicationMethods] = useState<string[]>(
        initialCommunicationMethods
    );
    const [advertisement, setAdvertisement] = useState(advertisementAccepted);

    const communicationOptions = [
        { id: "phone", label: "Phone" },
        { id: "sms", label: "SMS" },
        { id: "email", label: "Email" },
        { id: "chatbot", label: "Chatbot" },
        { id: "whatsapp", label: "WhatsApp" },
        { id: "instore", label: "In Store" },
    ];

    const handleCommunicationChange = (methodId: string, checked: boolean) => {
        if (checked) {
            setCommunicationMethods([...communicationMethods, methodId]);
        } else {
            setCommunicationMethods(communicationMethods.filter((m) => m !== methodId));
        }
    };

    return (
        <div className="flex flex-col gap-4 border-b py-4 text-sm">
            {/* Responsible */}
            <div className="flex flex-col gap-0.5">
                <span className="font-semibold">Responsible:</span>
                <span className="text-gray-500 text-[13px]">{responsible}</span>
            </div>

            {/* Customer Source */}
            <div className="flex flex-col gap-0.5">
                <span className="font-semibold">Customer Source:</span>
                <span className="text-gray-500 text-[13px]">{customerSource}</span>
            </div>

            {/* Location */}
            <div className="flex flex-col gap-0.5">
                <span className="font-semibold">Location:</span>
                <span className="text-gray-500 text-[13px]">{location}</span>
            </div>

            {/* Communication Method */}
            <div className="flex flex-col gap-0.5">
                <span className="font-semibold">Communication Method:</span>
                {editMode ? (
                    <div className="grid md:grid-cols-4 sm:grid-cols-3 grid-cols-1 gap-4 mt-3">
                        {communicationOptions.map((option) => (
                            <div key={option.id} className="flex items-center space-x-2">
                                <Checkbox
                                    id={option.id}
                                    checked={communicationMethods.includes(option.id)}
                                    onCheckedChange={(checked) =>
                                        handleCommunicationChange(option.id, checked as boolean)
                                    }
                                    className="w-5 h-5"
                                />
                                <Label htmlFor={option.id} className="text-[13px] font-normal">
                                    {option.label}
                                </Label>
                            </div>
                        ))}
                    </div>
                ) : (
                    <span className="text-gray-500 text-[13px]">
                        {communicationMethods
                            .map((method) => {
                                const option = communicationOptions.find((o) => o.id === method);
                                return option ? option.label : method;
                            })
                            .join(", ")}
                    </span>
                )}
            </div>

            {/* Advertisement */}
            <div className="flex flex-col gap-0.5 mt-2">
                <span className="font-semibold">Advertisement:</span>
                {editMode ? (
                    <div className="flex items-center gap-6 pt-3 text-[13px]">
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="advertisement"
                                checked={advertisement}
                                onCheckedChange={(checked) => setAdvertisement(checked as boolean)}
                                className="w-5 h-5"
                            />
                            <Label htmlFor="advertisement" className="text-sm font-normal">
                                Accepted
                            </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="advertisement"
                                checked={!advertisement}
                                onCheckedChange={(checked) => setAdvertisement(checked as boolean)}
                                className="w-5 h-5"
                            />
                            <Label htmlFor="advertisement" className=" font-normal">
                                Not Accepted
                            </Label>
                        </div>
                    </div>
                ) : (
                    <span className="text-gray-500 text-[13px]">
                        {advertisement ? "Accepted" : "Not Accepted"}
                    </span>
                )}
            </div>

            {/* Social Media */}
            <div className="flex flex-col gap-3">
                <span className="font-semibold">Social Media</span>
                <div className="flex items-center gap-4 flex-wrap">
                    <SocialMediaItem icon="facebook" title="Facebook" />
                    <SocialMediaItem icon="insta" title="Instagram" />
                    <SocialMediaItem icon="tiktok" title="TikTok" />
                    <SocialMediaItem icon="twitterX" title="X" />
                    <SocialMediaItem icon="snapchat" title="Snapchat" />
                    <SocialMediaItem icon="pinterest" title="Pinterest" />
                    <SocialMediaItem icon="youtube" title="Youtube" />
                    <SocialMediaItem icon="whatsapp" title="Whatsapp" />
                </div>
            </div>
        </div>
    );
};

export default LeadData;