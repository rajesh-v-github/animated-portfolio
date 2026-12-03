"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="focus-ring inline-flex items-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/60 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
    >
      <Printer className="h-4 w-4 text-primary" aria-hidden="true" />
      Print
    </button>
  );
}
