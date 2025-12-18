"use client";

import { useEffect } from "react";
import { cn } from "@/src/shared/lib/utils";
import { ComponentProps } from "react";
import { Button } from "./Button-2";

interface ModalProps extends ComponentProps<"div"> {
  isOpen: boolean;
  onClose: () => void;
}

export function Modal({ isOpen, onClose, children, className, ...props }: ModalProps) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div className="relative max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
        <Button
          onClick={onClose}
          className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow text-black"
        >
          x
        </Button>
        {children}
      </div>
    </div>
  );
}
