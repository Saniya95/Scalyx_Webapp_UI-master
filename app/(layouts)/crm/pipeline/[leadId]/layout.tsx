'use client';
import { LeadDetailsContextProvider } from '@/components/crm/context/useLeadDetailsContext';
import { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {


    return (
        <LeadDetailsContextProvider>
            {children}
        </LeadDetailsContextProvider>
    );
}