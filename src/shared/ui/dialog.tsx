"use client";

import { type ReactNode, type RefObject, useRef } from "react";

export function useDialog() {
  const element = useRef<HTMLDialogElement>(null);

  const open = () => {
    element.current?.showModal();
  };

  const close = () => {
    element.current?.close();
  };

  const toggle = () => {
    if (element.current?.open) close();
    else open();
  };

  return { element, open, close, toggle };
}

export function Dialog({
  element,
  label,
  className,
  onClose,
  children,
}: {
  element: RefObject<HTMLDialogElement | null>;
  label: string;
  className: string;
  onClose?: () => void;
  children: ReactNode;
}) {
  return (
    <dialog
      ref={element}
      aria-label={label}
      className={className}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {children}
    </dialog>
  );
}
