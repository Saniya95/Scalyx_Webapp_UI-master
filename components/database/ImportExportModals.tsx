"use client";
import { useMemo, useRef, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Check, X, Loader2 } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';

type ModalState = 'idle' | 'loading' | 'success' | 'error';

export function useImportExportState() {
  const [importState, setImportState] = useState<ModalState>('idle');
  const [exportState, setExportState] = useState<ModalState>('idle');
  const [whichOpen, setWhichOpen] = useState<null | 'import' | 'export'>(null);

  return {
    importState,
    setImportState,
    exportState,
    setExportState,
    whichOpen,
    setWhichOpen,
  } as const;
}

export function ImportExportDialog({
  open,
  onOpenChange,
  title,
  state,
  setState,
  contextCount,
  kind,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  title: string;
  state: ModalState;
  setState: (s: ModalState) => void;
  contextCount?: number; // selected rows count for summary text
  kind: 'import' | 'export';
}) {
  const [scope, setScope] = useState<'all' | 'page' | 'selected'>('all');
  const [format, setFormat] = useState<'csv' | 'excel'>('csv');
  const [file, setFile] = useState<File | null>(null);
  const [overwrite, setOverwrite] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Resets when dialog opens/closes
  const reset = () => {
    setScope('all');
    setFormat('csv');
  setFile(null);
  setOverwrite(false);
  };

  const selectedLabel = useMemo(() => `Selected: ${contextCount ?? 0} supplier${(contextCount ?? 0) === 1 ? '' : 's'}`,[contextCount]);

  return (
    <Dialog open={open} onOpenChange={(v)=>{ if(!v){ reset(); } onOpenChange(v); }}>
      <DialogContent className="sm:max-w-[640px]">
        <DialogHeader>
          <DialogTitle className="text-[15px]">{title}</DialogTitle>
        </DialogHeader>

  {/* Idle Views */}
  {state === 'idle' && kind === 'export' && (
          <div className="rounded-lg border p-4 space-y-6">
            <div>
              <div className="text-[13px] font-medium mb-2">How do you want to export the suppliers?</div>
              <RadioGroup value={scope} onValueChange={(v)=> setScope(v as any)} className="gap-3">
                <label className="flex items-center gap-2 text-[13px]">
                  <RadioGroupItem value="all" />
                  All suppliers
                </label>
                <label className="flex items-center gap-2 text-[13px]">
                  <RadioGroupItem value="page" />
                  Current page
                </label>
                <label className="flex items-center gap-2 text-[13px]">
                  <RadioGroupItem value="selected" />
                  {selectedLabel}
                </label>
              </RadioGroup>
            </div>

            <div>
              <div className="text-[13px] font-medium mb-2">Export As</div>
              <RadioGroup value={format} onValueChange={(v)=> setFormat(v as any)} className="gap-3">
                <label className="flex items-center gap-2 text-[13px]">
                  <RadioGroupItem value="csv" />
                  CSV file
                </label>
                <label className="flex items-center gap-2 text-[13px]">
                  <RadioGroupItem value="excel" />
                  Excel
                </label>
              </RadioGroup>
            </div>

            <div className="flex justify-between pt-2">
              <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button className="bg-gray-900 text-white" onClick={() => setState('loading')}>Export Suppliers</Button>
            </div>
          </div>
        )}

        {state === 'idle' && kind === 'import' && (
          <div className="rounded-lg border p-4 space-y-4">
            <div
              onDragOver={(e)=>{e.preventDefault();}}
              onDrop={(e)=>{ e.preventDefault(); const f = e.dataTransfer.files?.[0]; if(f) setFile(f); }}
              className="border-2 border-dashed rounded-lg px-6 py-12 text-center border-sky-200"
            >
              <div className="text-[13px] text-gray-700">
                <button className="inline-flex flex-col items-center gap-2" onClick={()=> fileInputRef.current?.click()}>
                  <svg viewBox="0 0 24 24" className="size-6 text-gray-600" fill="none" stroke="currentColor"><path d="M12 16V4m0 0l-4 4m4-4l4 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M20 16v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <span>Drag & drop file or click here to upload</span>
                </button>
                <div className="text-[11px] text-gray-500 mt-1">Accepted formats: CSV, Excel files</div>
              </div>
              <input ref={fileInputRef} type="file" className="hidden" accept=".csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" onChange={(e)=>{ const f = e.target.files?.[0]; if(f) setFile(f); }} />
            </div>

            {/* File pill + overwrite */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                {file && (
                  <span className="inline-flex items-center gap-2 text-[12px] px-2.5 py-1.5 border rounded-full">
                    {file.name}
                    <button className="text-gray-500 hover:text-gray-700" aria-label="Remove file" onClick={()=> setFile(null)}>
                      <X className="size-3.5" />
                    </button>
                  </span>
                )}
              </div>
            </div>

            <label className="flex items-center gap-2 text-[13px]">
              <Checkbox checked={overwrite} onCheckedChange={(v)=> setOverwrite(Boolean(v))} />
              Overwrite existing suppliers with matching email or phone
            </label>

            <div className="flex justify-between pt-2">
              <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button className="bg-gray-900 text-white" disabled={!file} onClick={() => setState('loading')}>Import Suppliers</Button>
            </div>
          </div>
        )}

        {/* Loading */}
  {state === 'loading' && (
          <div className="py-14 flex flex-col items-center gap-6">
            <div className="relative size-24">
              <Loader2 className="absolute inset-0 m-auto size-20 animate-spin text-gray-900" />
            </div>
      <div className="text-[13px] text-gray-700">{kind === 'export' ? 'Exporting...' : 'Importing...'}</div>
            <div>
              <Button className="bg-gray-800 text-white" onClick={() => setState('success')}>Close</Button>
            </div>
          </div>
        )}

        {/* Success */}
        {state === 'success' && (
          <div className="py-14 flex flex-col items-center gap-6">
            <div className="relative size-24">
              <div className="absolute inset-0 rounded-full border-4 border-emerald-200" />
              <Check className="absolute inset-0 m-auto size-16 text-emerald-600" />
            </div>
            <div className="text-center">
              <div className="text-[15px] font-medium">{kind === 'export' ? 'Exported Successfully' : 'Imported Successfully'}</div>
              <div className="text-[12px] text-gray-600">{kind === 'export' ? `Suppliers have been exported to ${format.toUpperCase()} file` : 'Suppliers have been imported to the list'}</div>
            </div>
            <div>
              <Button className="bg-gray-800 text-white" onClick={() => { setState('idle'); onOpenChange(false); }}>Close</Button>
            </div>
          </div>
        )}

        {/* Error */}
        {state === 'error' && (
          <div className="py-14 flex flex-col items-center gap-6">
            <div className="relative size-24">
              <div className="absolute inset-0 rounded-full border-4 border-red-200" />
              <X className="absolute inset-0 m-auto size-16 text-red-500" />
            </div>
            <div className="text-center">
              <div className="text-[15px] font-medium">{kind === 'export' ? 'Export Failed. Please Try Again.' : 'Import Failed. Please Try Again.'}</div>
              <button className="text-[12px] text-gray-700 underline mt-1">Click here for more details</button>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => { setState('idle'); }}>Cancel</Button>
              <Button className="bg-gray-800 text-white" onClick={() => setState('loading')}>Try Again</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
