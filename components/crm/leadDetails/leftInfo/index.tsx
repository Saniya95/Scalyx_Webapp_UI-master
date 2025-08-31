import React  from 'react'
import Header from './Header'
import UserProfile from './UserProfile'
import ContactItem from './ContactItem'
import LeadData from './LeadData'
import Image from 'next/image'
import { toAbsoluteUrl } from '@/lib/helpers'
import EmailDialog  from '../dialogs/email'
import SmsDialog from '../dialogs/sms'
import CallTranscriptionDialog from '../dialogs/callTranscription'
import SendEmail from '../dialogs/sendEmail'
import SendSmsDialog from '../dialogs/sendSms'
import CallDialog from '../dialogs/call'
import ReminderDialog from '../dialogs/reminder'
import AddNewReminderDialog from '../dialogs/reminder/AddNewReminder'
import MeetingsDialog from '../dialogs/meetings'
import NewMeetingDialog from '../dialogs/newMeeting'
import ReviewMeeting from '../dialogs/newMeeting/ReviewMeeting'
import { useLeadDetailsContext } from '../../context/useLeadDetailsContext'


const LeadLeftInfo = () => {
    const {
        editMode,
        activeDialog,
        setActiveDialog,
        meetingDialogMode,
        setMeetingDialogMode,
        setShowMeetingSuccessMsg,
    } = useLeadDetailsContext();


    return (
        <div className='bg-white rounded-lg p-4 border relative'>
            <Header />
            <div className='border-b py-4 flex flex-col gap-6'>
                <UserProfile />
                <div className="flex flex-wrap items-center gap-6">
                    <ContactItem 
                    icon='mail' 
                    title="Mail"
                    onClick={() => setActiveDialog('email')}
                    />
                    <ContactItem 
                    icon='sms' 
                    title="SMS" 
                    onClick={() => setActiveDialog('sms')}
                    />
                    <ContactItem 
                    icon='whatsapp' 
                    title="WhatsApp" 
                    onClick={() => setActiveDialog('call')}
                    />
                    <ContactItem 
                    icon='call' 
                    title="Call" 
                    onClick={() => setActiveDialog('call-transcription')}
                    />
                    <ContactItem 
                    icon='reminder' 
                    title="Reminder" 
                    count={3} 
                    onClick={() => setActiveDialog('reminders')}
                    />
                    <ContactItem 
                    icon='meeting' 
                    title="Meeting" 
                    count={2} 
                    onClick={() => setActiveDialog('meetings')}
                    />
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

            <div>
                <LeadData editMode={editMode} />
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
                <p className="mt-2 text-[14px]">Based on what I can see from his social media, Mike Johnson seems to be laid out, statement jewelry. Think chunky silver chains, oversized rings with unique designs, and maybe some edgy pendants—but still that stands out and has a bit of a rugged vibe. He's not really into delicate or minimalist pieces; it's more about pieces that scream personality and attitude.</p>
                <p className="mt-2 font-semibold">Interests & Preferences:</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>The customer is focusing on high-end, luxury jewelry pieces from iconic brands and looking for:</li>
                    <li>Engagement ring from Tiffany & Co</li>
                    <li>Chain bracelet from Gucci</li>
                    <li>Necklace from Balenciaga</li>
                </ul>
            </div>

            {/* Dialogs */}
            <EmailDialog 
            open={activeDialog === 'email'} 
            onClose={() => setActiveDialog(null)} 
            onRespond={() => setActiveDialog('send-email')}
            />
            <SmsDialog 
            open={activeDialog === 'sms'} 
            onClose={() => setActiveDialog(null)} 
            onRespond={() => setActiveDialog('send-sms')}
            />
            <CallTranscriptionDialog 
            open={activeDialog === 'call-transcription'} 
            onClose={() => setActiveDialog(null)} 
            />
            <SendEmail
            open={activeDialog === 'send-email'} 
            onClose={() => setActiveDialog(null)} 
            onSend={() => setActiveDialog(null)}
            />
            <SendSmsDialog
            open={activeDialog === 'send-sms'} 
            onClose={() => setActiveDialog(null)} 
            onSend={() => setActiveDialog(null)}
            onCancel={() => setActiveDialog(null)}
            />
            <CallDialog
            open={activeDialog === 'call'} 
            onClose={() => setActiveDialog(null)} 
            onCall={() => setActiveDialog(null)}
            onCancel={() => setActiveDialog(null)}
            />
            <ReminderDialog
            open={activeDialog === 'reminders'} 
            onClose={() => setActiveDialog(null)} 
            onAddNew={() => setActiveDialog('new-reminder')}
            />
            <AddNewReminderDialog 
            open={activeDialog === 'new-reminder'}
            onClose={() => setActiveDialog(null)}
            />

            <MeetingsDialog 
            open={activeDialog === 'meetings'}
            onClose={() => setActiveDialog(null)}
            onAddNew={() => {
                setMeetingDialogMode('new');
                setActiveDialog('new-meeting')
            }}
            onEdit={() => {
                setMeetingDialogMode('edit');
                setActiveDialog('new-meeting');
            }}
            />

            <NewMeetingDialog
            open={activeDialog === 'new-meeting'}
            onClose={() => {
                setActiveDialog('meetings')
            }}
            mode={meetingDialogMode}
            onNext={() => {
                setActiveDialog('new-meeting-review');
            }}
            />

            <ReviewMeeting
            open={activeDialog === 'new-meeting-review'}
            onClose={() => setActiveDialog('new-meeting')}
            mode={meetingDialogMode}
            onComplete={() => {
                setShowMeetingSuccessMsg(true);
                setActiveDialog(null)
            }}
            />  

        </div>
    )
}

export default LeadLeftInfo