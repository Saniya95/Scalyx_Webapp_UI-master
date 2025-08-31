"use client"
import AddLeadDialogs from '@/components/crm/pipeline/addLeadDialogs'
import PipelineHeader from '@/components/crm/pipeline/Header'
import Leads from '@/components/crm/pipeline/leads'
import ShowReport from '@/components/crm/pipeline/showReport'
import React from 'react'

const Pipeline = () => {
    return (
        <div className='pb-10'>
            <PipelineHeader />
            <ShowReport />
            <Leads />

            <AddLeadDialogs />
        </div>
    )
}

export default Pipeline