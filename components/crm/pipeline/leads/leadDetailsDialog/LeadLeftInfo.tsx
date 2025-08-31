import { toAbsoluteUrl } from "@/lib/helpers";
import Image from "next/image";

const SocialMediaItem = ({ icon , title } : { icon : string , title : string}) => {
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
    )
}

const ContactMethodItem = ({ icon , title } : { icon : string , title : string }) => {
    return (
        <button 
        className="w-8 h-8 border rounded-full border-black flex items-center justify-center hover:scale-[1.1] duration-100 ease-in-out cursor-pointer" 
        title={title}
        >
            <Image
            src={toAbsoluteUrl(`/media/socials/${icon}.svg`)}
            width={16}
            height={16}
            alt={title}
            />
        </button>
    )
}

const LeadLeftInfo = () => {
    return (
        <div className="flex flex-col bg-white border rounded-lg min-w-[300px] p-3">
            <div className="border-b ">
                <div className="flex justify-between">
                    <div className="flex items-center gap-2">
                        <img
                            className="w-12 h-12 rounded-lg object-cover"
                            src={toAbsoluteUrl(`/media/avatars/300-1.png`)}
                            alt="Portrait of Mike Johnson smiling, dark hair and beard, in professional attire"
                        />
                        <div className="">
                            <p className="font-semibold text-sm">Mike Johnson</p>
                            <p className="text-xs text-gray-500">mikej@gmail.com</p>
                            <p className="text-[13px] text-gray-500 mt-0.5">+1 456 987 951</p>
                        </div>

                    </div>
                    <div className="text-xs bg-red-600 text-white rounded-full px-2 py-0.5 font-medium h-fit">Dead Lead</div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 my-4">
                    <ContactMethodItem icon='mail' title="Mail" />
                    <ContactMethodItem icon='sms' title="SMS" />
                    <ContactMethodItem icon='whatsapp' title="WhatsApp" />
                    <ContactMethodItem icon='call' title="Call" />
                    <ContactMethodItem icon='reminder' title="Reminder" />
                    <ContactMethodItem icon='meeting' title="Meeting" />
                </div>
            </div>

            <div className="flex items-center justify-between border-b py-4 text-sm">
                <div className="flex items-center gap-1">
                    <span className="font-semibold">Date Created:</span>
                    <span className="text-[13px] text-gray-500">12.12.2024</span>
                </div>
                <div className="flex items-center gap-1">
                    <span className="font-semibold">Time Waiting:</span>
                    <span className="text-[13px] text-gray-500">1h 34m</span>
                </div>
            </div>

            <div className="flex items-center justify-between border-b py-4 text-sm">
                <div className="flex items-center gap-1">
                    <span className="font-semibold">Probable Budget:</span>
                    <span className="text-[13px] text-gray-500">$3,000.00</span>
                </div>
            </div>

            {/* Lead Data */}
            <div className="flex flex-col gap-4 border-b py-4 text-sm">
            
                <div className="flex flex-col gap-0.5">
                    <span className="font-semibold">Responsible:</span>
                    <span className='text-gray-500 text-[13px]'>Andy Cooper</span>
                </div>
                <div className="flex flex-col gap-0.5">
                    <span className="font-semibold">Customer Source:</span>
                    <span className='text-gray-500 text-[13px]'>Focused on holidays and events to website - Ad ID: 384693</span>
                </div>
                <div className="flex flex-col gap-0.5">
                    <span className="font-semibold">Location:</span>
                    <span className='text-gray-500 text-[13px]'>Austin, TX</span>
                </div>
                <div className="flex flex-col gap-0.5">
                    <span className="font-semibold">Communication Method:</span>
                    <span className='text-gray-500 text-[13px]'>SMS, Email, Chatbot, WhatsApp, In Store</span>
                </div>
                <div className="flex flex-col gap-0.5">
                    <span className="font-semibold">Advertisement:</span>
                    <span className='text-gray-500 text-[13px]'>Accepted</span>
                </div>
                <div className="flex flex-col gap-2 ">
                    <span className="font-semibold">Social Media</span>
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                        <SocialMediaItem icon='facebook' title="Facebook" />
                        <SocialMediaItem icon='insta' title="Instagram" />
                        <SocialMediaItem icon='tiktok' title="TikTok" />
                        <SocialMediaItem icon='twitterX' title="X" />
                        <SocialMediaItem icon='snapchat' title="Snapchat" />
                        <SocialMediaItem icon='pinterest' title="Pinterest" />
                        <SocialMediaItem icon='youtube' title="Youtube" />
                        <SocialMediaItem icon='whatsapp' title="Whatsapp" />
                        {/* <SocialMediaItem icon='redit' title="Redit" /> */}
                    </div>
                </div>
            </div>

            <div className="text-sm text-gray-600 dark:text-gray-400 mt-4 space-y-1">
                <div className="flex items-center gap-1.5">
                    <Image
                    src={toAbsoluteUrl(`/media/app/chatbot/logo.svg`)}
                    width={16}
                    height={16}
                    alt={'AI'}
                    />
                    <p><strong>AI Summary</strong></p>
                </div>
                <p className="mt-2 text-[13px]">Based on what I can see from his social media, Mike Johnson seems to be laid out, statement jewelry. Think chunky silver chains, oversized rings with unique designs, and maybe some edgy pendants—but still that stands out and has a bit of a rugged vibe. He's not really into delicate or minimalist pieces; it's more about pieces that scream personality and attitude.</p>
                <p className="mt-2 font-semibold">Interests & Preferences:</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>The customer is focusing on high-end, luxury jewelry pieces from iconic brands and looking for:</li>
                    <li>Engagement ring from Tiffany & Co</li>
                    <li>Chain bracelet from Gucci</li>
                    <li>Necklace from Balenciaga</li>
                </ul>
            </div>
        </div>
    );
}

export default LeadLeftInfo;