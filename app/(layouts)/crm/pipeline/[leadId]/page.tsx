'use client'
import { useLeadDetailsContext } from '@/components/crm/context/useLeadDetailsContext'
import Header from '@/components/crm/leadDetails/Header'
import LeadLeftInfo from '@/components/crm/leadDetails/leftInfo'
import LeadRightInfo from '@/components/crm/leadDetails/rightInfo'
import { Button } from '@/components/ui/button'
import React, { useEffect } from 'react'

const LeadDetails = () => {
    const {
        editMode,
        setEditMode ,
        meetingDialogMode ,
        showMeetingSuccessMsg,
        setShowMeetingSuccessMsg,
    } = useLeadDetailsContext();

    useEffect(() => {
        let timer: NodeJS.Timeout;

        if (showMeetingSuccessMsg) {
            timer = setTimeout(() => {
                setShowMeetingSuccessMsg(false);
            }, 2000);
        }

        return () => {
            if (timer) clearTimeout(timer);
        };
    }, [showMeetingSuccessMsg, setShowMeetingSuccessMsg])


    return (
        <div className='pb-12'>
            {
                showMeetingSuccessMsg && (
                    <div className='bg-green-600 rounded-b-md -mt-0.5 py-2 text-center text-white text-sm'>
                        {
                            meetingDialogMode === 'new'
                                ?
                                'The meeting has been scheduled successfully'
                                :
                                'The meeting has been Edited successfully'
                        }
                    </div>
                )
            }
            <div className='pt-2 '>
                <div className='border-b border-slate-200 py-4'>
                    <Header />
                </div>
                <div className='mt-4 grid md:grid-cols-2 grid-cols-1 gap-6'>
                    <LeadLeftInfo />
                    <LeadRightInfo />
                </div>
                {
                    editMode && (
                        <footer className='flex items-center justify-between gap-4 mt-6'>
                            <Button
                                variant='outline'
                                className='py-5 px-10 border-black'
                                onClick={() => setEditMode(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                className='py-5 px-10'
                                onClick={() => setEditMode(false)}
                            >
                                Save
                            </Button>
                        </footer>
                    )
                }
            </div>
        </div>
    )
}

export default LeadDetails