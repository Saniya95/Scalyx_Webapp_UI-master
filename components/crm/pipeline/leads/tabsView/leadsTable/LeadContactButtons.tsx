import { toAbsoluteUrl } from "@/lib/helpers";
import {
  Mail,
  MessageSquareText,
  PhoneCall,
} from "lucide-react";
import Image from "next/image";

const LeadContactButtons = () => {
    return (
        <div className="flex items-center gap-3">
            <button className="w-6 h-6 rounded-full border border-black flex items-center justify-center hover:scale-[1.05] duration-150 ease-in-out cursor-pointer">
                <Mail size={14} />
            </button>
            <button className="w-6 h-6 rounded-full border border-black flex items-center justify-center hover:scale-[1.05] duration-150 ease-in-out cursor-pointer">
                <MessageSquareText size={14} />
            </button>
            <button className="w-6 h-6 rounded-full border border-black flex items-center justify-center hover:scale-[1.05] duration-150 ease-in-out cursor-pointer">
                <Image
                    src={toAbsoluteUrl(`/media/socials/whatsapp.svg`)}
                    alt={'Whatsapp'}
                    width={13}
                    height={13}
                />
            </button>
            <button className="w-6 h-6 rounded-full border border-black flex items-center justify-center hover:scale-[1.05] duration-150 ease-in-out cursor-pointer">
                <PhoneCall size={14} />
            </button>
        </div>
    )
}

export default LeadContactButtons