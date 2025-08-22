"use client";

import * as React from "react";

interface ContextMenuProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
}

export function ContextMenu({ trigger, children }: ContextMenuProps) {
  const [open, setOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  return (
    <div className="relative inline-block">
      <div onClick={(e) => { e.preventDefault(); setOpen((v) => !v); }}>
        {trigger}
      </div>
      {open ? (
        <div ref={menuRef} className="absolute right-0 mt-2 min-w-44 rounded-md border border-border bg-background/95 shadow-xl z-50">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function ContextMenuItem({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="w-full text-left px-3 py-2 text-sm hover:bg-foreground/5">
      {children}
    </button>
  );
}




