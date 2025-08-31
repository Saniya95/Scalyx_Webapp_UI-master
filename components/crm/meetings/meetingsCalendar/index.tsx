import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { enUS } from 'date-fns/locale';
import { Meeting } from './meeting';
import { CalendarEvent } from './CalendarEvent';
import { useMeetingContext } from '../../context/useMeetingContext';

const locales = {
    'en-US': enUS,
};

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales,
});

interface MeetingCalendarProps {
    meetings: Meeting[];
}

export default function MeetingsCalendar({ meetings }: MeetingCalendarProps) {
    const { calendarDate , setCalendarDate } = useMeetingContext();

    const eventPropGetter = () => {
        return {
            style: {
                backgroundColor: 'transparent',
                border: 'none',
            },
            className: 'p-0',
        };
    };

    const components = {
        event: (props: { event: Meeting }) => <CalendarEvent event={props.event} />,
        
    };

    return (
        <div className="flex-1 w-full h-full">
            <Calendar
                localizer={localizer}
                events={meetings}
                startAccessor="start"
                endAccessor="end"
                style={{
                    height: 900
                }}
                date={calendarDate}
                view={'month'}
                onNavigate={setCalendarDate}
                eventPropGetter={eventPropGetter}
                components={components}
                
            />
        </div>
    );
}