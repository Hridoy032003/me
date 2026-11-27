"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import { AnimatePresence } from "framer-motion";
import { Download, ExternalLink, FileText, Printer } from "lucide-react";
import { Modal } from "./Modal";
import { profile } from "@/data/portfolio";

const FILE = "/resume.pdf";

const styles = {
  solid: "bg-foreground text-background hover:bg-accent",
  outline: "border border-foreground/30 text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
  small: "bg-foreground/5 text-foreground hover:bg-foreground hover:text-background",
} as const;

function ResumePreview({ onClose }: { onClose: () => void }) {
  const frame = useRef<HTMLIFrameElement>(null);

  const print = () => {
    try {
      frame.current?.contentWindow?.focus();
      frame.current?.contentWindow?.print();
    } catch {
      window.open(FILE, "_blank");
    }
  };

  const actionBtn =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition";

  return (
    <Modal label="Resume preview" onClose={onClose} className="h-[94vh] max-w-4xl">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line px-6 py-4 pr-16">
        <div className="mr-auto">
          <p className="label text-muted">Resume</p>
          <h3 className="text-xl font-semibold tracking-tight">{profile.name}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={FILE} download={`${profile.name.replace(/\s+/g, "-")}-Resume.pdf`} className={`${actionBtn} bg-foreground text-background hover:bg-accent`}>
            <Download className="h-4 w-4" /> Download
          </a>
          <button onClick={print} className={`${actionBtn} border border-foreground/30 hover:bg-foreground hover:text-background`}>
            <Printer className="h-4 w-4" /> Print
          </button>
          <a href={FILE} target="_blank" rel="noreferrer" className={`${actionBtn} border border-foreground/30 hover:bg-foreground hover:text-background`}>
            <ExternalLink className="h-4 w-4" /> Open
          </a>
        </div>
      </div>
      <div className="flex-1 bg-foreground/5 p-3 sm:p-5">
        <iframe
          ref={frame}
          src={`${FILE}#toolbar=0&navpanes=0&view=FitH`}
          title="Resume PDF"
          className="h-full w-full rounded-lg bg-white shadow-sm"
        />
      </div>
    </Modal>
  );
}

export function ResumeButton({
  variant = "outline",
  children = "Resume",
  className = "",
  icon = true,
}: {
  variant?: keyof typeof styles;
  children?: ReactNode;
  className?: string;
  icon?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition ${styles[variant]} ${className}`}
      >
        {icon && <FileText className="h-4 w-4" />}
        {children}
      </button>
      <AnimatePresence>{open && <ResumePreview onClose={close} />}</AnimatePresence>
    </>
  );
}
