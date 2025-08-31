interface MessageItemProps {
    text: string;
    isUser?: boolean;
}

const MessageItem = ({ text, isUser }: MessageItemProps) => {
    const alignment = isUser ? "justify-end" : "justify-start";
    const bgClass = isUser ? "bg-blue-100" : "bg-gray-200";

    return (
        <div className={`flex ${alignment} py-1`}>
            <div className={`${bgClass} px-4 py-2 rounded-lg max-w-[80%]`}>
                {text}
            </div>
        </div>
    );
}


export default MessageItem;