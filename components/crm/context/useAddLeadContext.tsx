"use client"
import React, { createContext, useContext, useState, Dispatch, SetStateAction } from "react";

interface UserDetails {
    name: string;
    email: string;
    phone: string;
    loyaltyNumber: string;
}

export interface AddLeadProduct {
    id: number;
    image: string;
    title: string;
    description: string;
    brand: string;
    serial: string;
    price?: number;
}

export interface LeadFormState {
    isProductSelected: boolean;
    user: UserDetails;
    product : AddLeadProduct | null;
    isUserSelectedFromDialog: boolean;
}

interface AddLeadContextType {
    activeDialog: string | null;
    setActiveDialog: Dispatch<SetStateAction<string | null>>;
    dialogMode: "edit" | "new";
    setDialogMode: Dispatch<SetStateAction<"edit" | "new">>;

    form: LeadFormState;
    setForm: Dispatch<SetStateAction<LeadFormState>>;

}

const AddLeadContext = createContext<AddLeadContextType | undefined>(undefined);

export function AddLeadContextProvider({ children }: { children: React.ReactNode }) {
    const [activeDialog, setActiveDialog] = useState<string | null>(null);
    const [dialogMode, setDialogMode] = useState<"edit" | "new">("new");

    const [form, setForm] = useState<LeadFormState>({
        isProductSelected: false ,
        product: null ,
        user: {
            name: "",
            email: "",
            phone: "",
            loyaltyNumber: "",
        },
        isUserSelectedFromDialog:false
    });

    const value: AddLeadContextType = {
        activeDialog,
        setActiveDialog,
        dialogMode,
        setDialogMode,
        form,
        setForm,
    };

    return <AddLeadContext.Provider value={value}>{children}</AddLeadContext.Provider>;
}

export function useAddLeadContext() {
    const context = useContext(AddLeadContext);
    if (!context) {
        throw new Error("useAddLeadContext must be used within Provider");
    }
    return context;
}
