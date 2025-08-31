import React, { createContext, useContext, useState, Dispatch, SetStateAction } from "react";

interface LeadDetailsContextType {
    editMode: boolean;
    setEditMode: Dispatch<SetStateAction<boolean>>;
    activeDialog: string | null;
    setActiveDialog: Dispatch<SetStateAction<string | null>>;
    meetingDialogMode: 'edit' | 'new';
    setMeetingDialogMode: Dispatch<SetStateAction<'edit' | 'new'>>;
    showMeetingSuccessMsg: boolean;
    setShowMeetingSuccessMsg: Dispatch<SetStateAction<boolean>>;
}

const LeadDetailsContext = createContext<LeadDetailsContextType | undefined>(undefined);

export function LeadDetailsContextProvider({ children }: { children: React.ReactNode }) {
    const [editMode, setEditMode] = useState(false);
    const [activeDialog, setActiveDialog] = useState<string | null>(null);
    const [meetingDialogMode, setMeetingDialogMode] = useState<'edit' | 'new'>('new');
    const [showMeetingSuccessMsg, setShowMeetingSuccessMsg] = useState(false);

    const value = {
        editMode,
        setEditMode,
        activeDialog,
        setActiveDialog,
        meetingDialogMode,
        setMeetingDialogMode,
        showMeetingSuccessMsg,
        setShowMeetingSuccessMsg,
    };

    return <LeadDetailsContext.Provider value={value}>{children}</LeadDetailsContext.Provider>;
}

export function useLeadDetailsContext() {
    const context = useContext(LeadDetailsContext);
    if (!context) {
        throw new Error("useLeadDetailsContext must be used within Provider");
    }
    return context;
}