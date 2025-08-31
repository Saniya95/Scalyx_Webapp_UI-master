"use client";
import KPIHeader from '@/supplier/components/database/KPIHeader';
import DatabaseTable from '@/supplier/components/database/DatabaseTable';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Upload, Download, FileDown } from 'lucide-react';
import { ImportExportDialog, useImportExportState } from '@/supplier/components/database/ImportExportModals';
import { useState } from 'react';

export default function SuppliersPage() {
  const {
    importState,
    setImportState,
    exportState,
    setExportState,
    whichOpen,
    setWhichOpen,
  } = useImportExportState();

  const [selectedCount, setSelectedCount] = useState(0);

  return (
    <div className="pb-10">
      <div className='pt-2'>
        <header className='flex items-center justify-between mb-4'>
          <h1 className='text-[18px] font-semibold'>Supplier Database</h1>
          <div className='flex items-center gap-3'>
            <select className='border rounded-md text-[13px] px-3 py-2'>
              <option>Store A</option>
            </select>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className='bg-[#1A1A1A] text-white text-[13px] rounded-md px-4 py-2.5'>+ Add Supplier</button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[220px] p-0 overflow-hidden">
                <DropdownMenuItem className="py-2.5 text-[13px] gap-2" onClick={() => setWhichOpen('export')}>
                  <Upload className="size-4" />
                  Export
                </DropdownMenuItem>
                <DropdownMenuItem className="py-2.5 text-[13px] gap-2" onClick={() => setWhichOpen('import')}>
                  <Download className="size-4" />
                  Import
                </DropdownMenuItem>
                <DropdownMenuItem className="py-2.5 text-[13px] gap-2">
                  <FileDown className="size-4" />
                  Download Template
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <KPIHeader />

        <div className="grid grid-cols-12 gap-6 mt-4">
          <div className="col-span-12 xl:col-span-12">
            <DatabaseTable
              onSelectionChange={(n) => setSelectedCount(n)}
              onRequestExport={() => {
                setWhichOpen('export');
                setExportState('idle');
              }}
            />
          </div>
        </div>
      </div>

      {/* Import/Export modal flows */}
      <ImportExportDialog
        open={whichOpen === 'import'}
        onOpenChange={(v) => {
          if (!v) {
            setWhichOpen(null);
            setImportState('idle');
          }
        }}
        title="Import Suppliers"
        state={importState}
        setState={(s)=>{
          setImportState(s);
          if(s==='loading'){
            setTimeout(()=> setImportState('success'), 1200);
          }
        }}
        kind="import"
      />
      <ImportExportDialog
        open={whichOpen === 'export'}
        onOpenChange={(v) => {
          if (!v) {
            setWhichOpen(null);
            setExportState('idle');
          }
        }}
        title="Export Suppliers"
        state={exportState}
        setState={(s)=>{
          setExportState(s);
          // Simulate a short export to show loading -> success; keep logic minimal
          if(s==='loading'){
            setTimeout(()=> setExportState('success'), 1200);
          }
        }}
        contextCount={selectedCount}
        kind="export"
      />
    </div>
  );
}
