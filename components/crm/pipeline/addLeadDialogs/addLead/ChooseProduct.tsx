"use client";
import React, { useState } from "react";
import { ArrowRight, Camera, Search, X } from "lucide-react";
import { LeadFormState, useAddLeadContext } from "@/components/crm/context/useAddLeadContext";
import ProductsList, { Product } from "./ProductsList";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { toAbsoluteUrl } from "@/lib/helpers";
import Image from "next/image";

const ChooseProduct = () => {
    const [search, setSearch] = useState("");
    const { setForm, form } = useAddLeadContext();

    const handleSelectProduct = (product: Product) => {
        setForm((prev: LeadFormState) => ({ ...prev, product }));
        setSearch("");
    };

    return (
        <div className="p-4 rounded-xl shadow-sm bg-white space-y-4 relative">
            <div className="space-y-2">
                <h2 className="font-medium text-[15px] text-gray-500">Choose Product</h2>
                <div className="relative w-full border text-sm rounded-full py-2.5 focus-within:border-black px-4">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4">
                        <Search className="w-4 h-4" />
                    </span>
                    <input
                        placeholder={"Search by keyword, SKU, QR code or picture"}
                        className="pl-6 w-full border-none outline-none bg-transparent"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <div className="absolute top-0 right-0 bg-black rounded-full h-full flex items-center justify-center w-16">
                        {search.length === 0 ? (
                            <Camera size={20} color="white" />
                        ) : (
                            <ArrowRight size={20} color="white" />
                        )}
                    </div>
                    {search.length > 0 && (
                        <ProductsList search={search} onSelect={handleSelectProduct} />
                    )}
                </div>
            </div>


            {
                form?.product && (
                    <>
                        <div
                            className="flex items-center justify-between border rounded-lg border-b p-4 mt-2"
                        >
                            <div className="flex items-center gap-2 w-full">
                                <div className="bg-gray-50 rounded-md w-[70px] h-[65px] flex items-center justify-center">
                                    <Image
                                        src={toAbsoluteUrl(`/media/products/${form?.product?.image}`)}
                                        width={70}
                                        height={70}
                                        alt={form?.product?.title}
                                    />
                                </div>
                                <div className="flex flex-col w-full">
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-500 text-[13px]">
                                            {form?.product?.brand}
                                        </span>
                                        <div className="text-gray-500 text-[13px]">
                                            {form?.product?.serial}
                                        </div>
                                        <div></div>
                                    </div>
                                    <h3 className="font-medium text-base">
                                        {form?.product?.title}
                                    </h3>
                                    <p className="text-gray-500 text-[13px]">
                                        {form?.product?.description}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-black font-medium text-lg">
                                <span>{"$2,699.00"}</span>
                                <button onClick={() => {
                                    setForm(prev => ({ ...prev, product: null }))
                                }}
                                    className="cursor-pointer"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        </div>

                        <div className="font-medium text-sm mt-4">
                            <h3 className="mb-3">Item Type</h3>
                            <div className="flex items-center gap-10 font-normal">
                                <div className="flex items-center gap-2">
                                    <Checkbox id="store" />
                                    <Label htmlFor="store" className="font-normal">Store Item</Label>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Checkbox id="website" />
                                    <Label htmlFor="website" className="font-normal" >Website Item</Label>
                                </div>
                            </div>
                        </div>
                    </>
                )
            }
        </div>
    );
};

export default ChooseProduct;
