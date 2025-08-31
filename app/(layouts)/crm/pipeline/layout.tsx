'use client';
import { MeetingContextProvider } from '@/components/crm/context/useMeetingContext';
import { LeadDetailsContextProvider } from '@/components/crm/context/useLeadDetailsContext';
import { ReactNode } from 'react';
import { AddLeadContextProvider } from '@/components/crm/context/useAddLeadContext';

export default function Layout({ children }: { children: ReactNode }) {


    return (
        <LeadDetailsContextProvider>
            <MeetingContextProvider>
                <AddLeadContextProvider>
                    {children}
                </AddLeadContextProvider>
            </MeetingContextProvider>
        </LeadDetailsContextProvider>
    );
}