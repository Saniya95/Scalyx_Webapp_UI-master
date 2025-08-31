import Heading from '@/components/shared/Heading'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import React from 'react'
import StatusDropdown from './StatusDropdown'
import SettingsDropdown from './SettingsDropdown'
import { useMeetingContext } from '../../context/useMeetingContext'
import CalendarControls from './CalendarControls'

const MeetingsHeader = () => {
    const { setActiveDialog, setMeetingDialogMode } = useMeetingContext();

    return (
        <div className='flex items-center justify-between'>
            <Heading title={`Meetings Schedule `} />
            <div className='flex items-center gap-4'>
                <CalendarControls />
                <Button
                    className="bg-[#1A1A1A] cursor-pointer text-white px-5 py-5 rounded-lg hover:bg-black"
                    onClick={() => {
                        setMeetingDialogMode('new')
                        setActiveDialog('add-meeting')
                    }}
                >
                    <Plus size={15} />
                    <span>Add Meeting</span>
                </Button>
                <StatusDropdown />
                <SettingsDropdown />
            </div>
        </div>
    )
}

export default MeetingsHeader
