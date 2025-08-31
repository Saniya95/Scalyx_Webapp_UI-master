import React, { createContext, useContext, useState, Dispatch, SetStateAction } from "react";

interface UserDetails {
    name: string;
    email: string;
    phone: string;
    loyaltyNumber: string;
}

interface MeetingFormState {
    meetingType: string;
    selectedStaff: string;
    selectedDate: Date | undefined;
    timezone: string;
    selectedTime: string;
    user: UserDetails ;
    isUserSelectedFromDialog: boolean;
}

interface MeetingContextType {
    activeDialog: string | null;
    setActiveDialog: Dispatch<SetStateAction<string | null>>;
    meetingDialogMode: "edit" | "new";
    setMeetingDialogMode: Dispatch<SetStateAction<"edit" | "new">>;

    form: MeetingFormState;
    setForm: Dispatch<SetStateAction<MeetingFormState>>;
    calendarDate: Date;
    setCalendarDate: Dispatch<SetStateAction<Date>>;
}

const MeetingContext = createContext<MeetingContextType | undefined>(undefined);

export function MeetingContextProvider({ children }: { children: React.ReactNode }) {
    const [activeDialog, setActiveDialog] = useState<string | null>(null);
    const [meetingDialogMode, setMeetingDialogMode] = useState<"edit" | "new">("new");
    const [calendarDate , setCalendarDate] = useState(new Date())

    const [form, setForm] = useState<MeetingFormState>({
        meetingType: "video",
        selectedStaff: "andy-cooper",
        selectedDate: new Date(),
        timezone: "chicago",
        selectedTime: "10:00 AM",
        user: {
            name: "",
            email: "",
            phone: "",
            loyaltyNumber: "",
        },
        isUserSelectedFromDialog:false
    });

    const value: MeetingContextType = {
        activeDialog,
        setActiveDialog,
        meetingDialogMode,
        setMeetingDialogMode,
        form,
        setForm,
        calendarDate , 
        setCalendarDate
    };

    return <MeetingContext.Provider value={value}>{children}</MeetingContext.Provider>;
}

export function useMeetingContext() {
    const context = useContext(MeetingContext);
    if (!context) {
        throw new Error("useMeetingContext must be used within Provider");
    }
    return context;
}
