"use client"
import React from 'react'
import { useAddLeadContext } from '../../context/useAddLeadContext'
import AddLeadDialog from './addLead';
import AddCustomerDialog from './addCustomer';

const AddLeadDialogs = () => {
    const { activeDialog , setActiveDialog } = useAddLeadContext();
    return (
        <>
            <AddLeadDialog
            open={activeDialog === 'add-lead'}
            onClose={() => setActiveDialog('')}
            onRespond={() => setActiveDialog('')}
            />
            <AddCustomerDialog
            open={activeDialog === 'add-customer'}
            onClose={() => setActiveDialog('add-lead')}
            />
        </>
    )
}

export default AddLeadDialogs