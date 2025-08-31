"use client";
import { useMeetingContext } from '@/components/crm/context/useMeetingContext';
import ReviewMeeting from '@/components/crm/leadDetails/dialogs/newMeeting/ReviewMeeting';
import AddMeetingDialog from '@/components/crm/meetings/dialogs/addMeeting';
import CustomerDialogSearch from '@/components/crm/meetings/dialogs/addMeeting/CustomerSearchDialog';
import MeetingDetailsDialog from '@/components/crm/meetings/dialogs/meetingDetails'
import MeetingsHeader from '@/components/crm/meetings/header'
import MeetingsCalendar from '@/components/crm/meetings/meetingsCalendar';
import { generateDummyMeetings } from '@/components/crm/meetings/meetingsCalendar/generateMeetings';
import ZoneInfo from '@/components/crm/meetings/zoneInfo'
import React from 'react'

const Meetings = () => {
    const { activeDialog , setActiveDialog , setForm , meetingDialogMode , setMeetingDialogMode } = useMeetingContext();

    const meetings = generateDummyMeetings();

    return (
        <div className='pt-6 pb-12'>
            <div className='border-b pb-4'>
                <MeetingsHeader />
            </div>
            <div className='pt-4 flex gap-6'>
                <div className='flex-[0.2]'>
                    <ZoneInfo />
                </div>
                <div className='flex-1'>
                    <MeetingsCalendar meetings={meetings}  />
                </div>
            </div>


            {/* Dialogs */}
            <MeetingDetailsDialog
            open={activeDialog === 'meeting-details'}
            onClose={() => setActiveDialog(null)}
            onEdit={() => {
                setMeetingDialogMode('edit');
                setActiveDialog('add-meeting')
            }}
            />
            <AddMeetingDialog
            open={activeDialog === 'add-meeting'}
            onClose={() => setActiveDialog(null)}
            onNext={() => setActiveDialog('review-meeting')}
            />
            <CustomerDialogSearch
            open={activeDialog === 'find-customer'}
            onClose={() => setActiveDialog('add-meeting')}
            onChoose={(user) => {
                setForm(prev => ({
                    ...prev , user,
                    isUserSelectedFromDialog: true ,
                }))
                setActiveDialog('add-meeting')
            }}
            />

            <ReviewMeeting
            open={activeDialog === 'review-meeting'}
            onClose={() => setActiveDialog('add-meeting')}
            mode={meetingDialogMode}
            onComplete={() => {
                setActiveDialog(null);
            }}
            />  

        </div>
    )
}

export default Meetings