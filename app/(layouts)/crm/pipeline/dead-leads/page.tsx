"use client"
import DeadLeadsSearch from '@/components/crm/deadLeads/DeadLeadsSearch'
import DeadLeadsTable from '@/components/crm/deadLeads/DeadLeadsTable'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React from 'react'

const DeadLeads = () => {
    const router = useRouter();

    return (
        <div className='py-2'>
            <div className='flex items-center gap-2 border-b border-slate-200 py-4'>
                <button 
                onClick={() => router.back()} 
                className='cursor-pointer'
                >
                    <ArrowLeft size={16} />
                </button>
                <h2 className='font-semibold text-base'>
                    Dead Leads
                </h2>
            </div>

            <div className='mt-4 bg-white rounded-lg border p-4'>
                <DeadLeadsSearch />
                <div className='mt-4'>
                    <DeadLeadsTable />
                </div>
            </div>
        </div>
    )
}

export default DeadLeads