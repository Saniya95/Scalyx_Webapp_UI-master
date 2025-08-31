"use client"
import { Calendar } from '@/components/ui/calendar'
import React, { useEffect, useState } from 'react'
import moment from 'moment-timezone'
import TimezoneSelector from '@/components/shared/TimezoneSelector';
import { useMeetingContext } from '../../context/useMeetingContext';

const ZoneInfo = () => {
    const { calendarDate, setCalendarDate } = useMeetingContext();
    const [timezone, setTimezone] = useState("chicago");
    const [currentTime, setCurrentTime] = useState(moment().format("hh:mm:ss A"));

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(moment().format("hh:mm:ss A"));
        }, 1000);

        return () => clearInterval(interval);
    }, [timezone]);

    return (
        <div className='space-y-6'>
            <Calendar
                mode="single"
                selected={calendarDate}
                onSelect={(date) => date && setCalendarDate(date)}
                className="rounded-md border shadow-sm w-full"
            />

            <div>
                <p className='text-sm font-medium'>Current Time</p>
                <p className='text-xl font-bold mt-1'>
                    {currentTime}
                </p>
            </div>

            <div className='w-full'>
                <TimezoneSelector
                    timezone={timezone}
                    onTimezoneChange={(zone) => setTimezone(zone)}
                />
            </div>
        </div>
    )
}

export default ZoneInfo
