// src/lib/dummy-data.ts
import { Meeting } from './meeting';

export const generateDummyMeetings = (): Meeting[] => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return [
        {
            id: '1',
            title: 'Kathryn Murphy',
            start: new Date(currentYear, currentMonth, 2, 10, 0),
            end: new Date(currentYear, currentMonth, 2, 10, 30),
            type: 'video',
        },
        {
            id: '2',
            title: 'Ralph Edwards',
            start: new Date(currentYear, currentMonth, 2, 11, 0),
            end: new Date(currentYear, currentMonth, 2, 11, 30),
            type: 'phone',
        },
        {
            id: '3',
            title: 'Darrell Stewart',
            start: new Date(currentYear, currentMonth, 3, 10, 0),
            end: new Date(currentYear, currentMonth, 3, 10, 30),
            type: 'in-store',
        },
        {
            id: '4',
            title: 'Floyd Miles',
            start: new Date(currentYear, currentMonth, 4, 10, 0),
            end: new Date(currentYear, currentMonth, 4, 10, 30),
            type: 'video',
        },
        {
            id: '5',
            title: 'Company Holiday',
            start: new Date(currentYear, currentMonth, 5, 0, 0),
            end: new Date(currentYear, currentMonth, 5, 23, 59),
            type: 'in-store',
        },
        {
            id: '6',
            title: 'Jane Cooper',
            start: new Date(currentYear, currentMonth, 7, 14, 0),
            end: new Date(currentYear, currentMonth, 7, 15, 0),
            type: 'video',
        },
        {
            id: '7',
            title: 'Robert Fox',
            start: new Date(currentYear, currentMonth, 9, 9, 30),
            end: new Date(currentYear, currentMonth, 9, 10, 30),
            type: 'phone',
        },
        {
            id: '8',
            title: 'Wade Warren',
            start: new Date(currentYear, currentMonth, 12, 11, 0),
            end: new Date(currentYear, currentMonth, 12, 12, 0),
            type: 'phone',
        },
    ];
};