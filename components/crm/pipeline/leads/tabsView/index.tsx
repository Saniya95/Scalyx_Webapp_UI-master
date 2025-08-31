"use client";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dispatch, SetStateAction } from 'react';
import SearchBar from '../Searchbar';
import { ViewMode } from '..';
import LeadsTable from './leadsTable';
import { leadsData } from './dummyData';


interface LeadTabsProps {
    viewMode : ViewMode
    setViewMode : Dispatch<SetStateAction<ViewMode>>
}

export default function TabsView({ setViewMode , viewMode } : LeadTabsProps ) {
  

  return (
    <Tabs defaultValue="new" className="w-full bg-white p-4 mt-1 shadow-sm rounded-md">
      <TabsList className="flex justify-start bg-white border-b p-0 h-auto">
        {["new", "contact", "proposal", "negotiation", "payment"].map((tab) => (
          <TabsTrigger
            key={tab}
            value={tab}
            className="capitalize px-4 py-2 text-sm font-medium text-gray-700 data-[state=active]:border-b-3 data-[state=active]:border-black data-[state=active]:text-black data-[state=active]:rounded-none"
          >
            {tab}
          </TabsTrigger>
        ))}
      </TabsList>
      
      <div className='mt-4'>
        <SearchBar viewMode={viewMode} setViewMode={setViewMode} />
      </div>
     

      <TabsContent value="new" className="mt-4">
        <LeadsTable leads={leadsData.new} />
      </TabsContent>
      <TabsContent value="contact" className="mt-4">
        <LeadsTable leads={leadsData.contact} />
      </TabsContent>
      <TabsContent value="proposal" className="mt-4">
        <LeadsTable leads={leadsData.proposal} />
      </TabsContent>
      <TabsContent value="negotiation" className="mt-4">
        <LeadsTable leads={leadsData.negotiation} />
      </TabsContent>
      <TabsContent value="payment" className="mt-4">
        <LeadsTable leads={leadsData.payment} />
      </TabsContent>
    </Tabs>
  );
}
