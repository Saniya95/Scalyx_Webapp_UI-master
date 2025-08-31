// src/components/calendar-event.tsx
import { useMeetingContext } from '../../context/useMeetingContext';
import { Meeting } from './meeting';
import { MEETING_TYPES } from './meeting.config';
import { Video, Phone , Calendar, Building2 } from 'lucide-react';

interface CalendarEventProps {
    event: Meeting;
}

const icons = {
    Video,
    Phone,
    Building2,
    Calendar,
};

export function CalendarEvent({ event }: CalendarEventProps) {
    const { setActiveDialog } = useMeetingContext();
    const meetingType = MEETING_TYPES[event.type];
    const Icon = icons[meetingType.icon as keyof typeof icons];

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div 
        className={`p-1 rounded text-xs h-full flex flex-col text-black`}
        style={{
            backgroundColor: meetingType.color
        }}
        onClick={() => {
            setActiveDialog('meeting-details')
        }}
        >
            <div className="font-medium truncate">{event.title}</div>
            <div className="flex items-center mt-1">
                <Icon size={14} className="mr-1" />
                <span>
                    {formatTime(event.start)} - {formatTime(event.end)}
                </span>
            </div>
        </div>
    );
}