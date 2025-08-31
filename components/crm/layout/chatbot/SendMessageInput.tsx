import { useState } from "react";
import { Camera, Paperclip, ArrowUp } from "lucide-react";

interface SendMessageInputProps {
    onSend: (message: string) => void;
}

const SendMessageInput = ({ onSend }: SendMessageInputProps) => {
    const [text, setText] = useState("");

    const handleSend = () => {
        if (!text.trim()) return;
        onSend(text.trim());
        setText("");
    };

    return (
        <div className="flex items-center justify-between border border-blue-500 rounded-full mx-3 py-1.5 px-4 mb-4 bg-white">
            <input
                className="border-none outline-none"
                type="text"
                placeholder="Ask anything"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <div className="flex items-center gap-2">
                <div className="border border-gray-500 text-gray-500 flex items-center justify-center rounded-full w-[28px] h-[28px] hover:bg-gray-500 hover:text-white duration-100 ease-in-out cursor-pointer">
                    <Paperclip size={16}/>
                </div>
                <div className="border border-gray-500 text-gray-500 flex items-center justify-center rounded-full w-[28px] h-[28px] hover:bg-gray-500 hover:text-white duration-100 ease-in-out cursor-pointer">
                    <Camera size={16} />
                </div>
                <button
                    onClick={handleSend}
                    className="p-1.5 rounded bg-gray-500 text-white"
                >
                    <ArrowUp size={16} />
                </button>
            </div>
        </div>
    );
}


export default SendMessageInput;