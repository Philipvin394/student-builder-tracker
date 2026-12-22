'use client';

import { useState } from 'react';
import { RotateCcw, AlertTriangle, X } from 'lucide-react';
import { useTracker } from '@/lib/useTracker';

export function ResetButton() {
  const { resetDemo } = useTracker();
  const [open, setOpen] = useState(false);

  const handleConfirmReset = () => {
    resetDemo();
    setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex cursor-pointer items-center gap-2 border border-neutral-800 bg-neutral-950/60 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400 transition hover:border-red-500/60 hover:bg-red-500/10 hover:text-red-400"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset data
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md border border-neutral-800 bg-[#0a0a0a] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2 text-red-400">
                <AlertTriangle className="h-5 w-5" />
                <h3
                  id="reset-dialog-title"
                  className="font-mono text-sm font-bold uppercase tracking-wider text-white"
                >
                  Reset all tracker data?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close modal"
                className="cursor-pointer text-neutral-500 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-neutral-400">
              This will clear your saved badges back to{' '}
              <strong className="text-white">0 / 21</strong> and remove your local
              reminders and preferences on this device. This action cannot be
              undone.
            </p>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="cursor-pointer border border-neutral-700 px-4 py-2 font-mono text-xs uppercase tracking-wider text-neutral-300 hover:bg-neutral-900"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="inline-flex cursor-pointer items-center justify-center gap-2 bg-red-500 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-red-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Yes, Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}