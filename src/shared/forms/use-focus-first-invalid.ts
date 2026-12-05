"use client";

import { type RefObject, useEffect, useState } from "react";

export function useFocusFirstInvalid(form: RefObject<HTMLFormElement | null>) {
  const [failedAttempts, setFailedAttempts] = useState(0);

  useEffect(() => {
    if (failedAttempts === 0) return;

    form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [form, failedAttempts]);

  return () => {
    setFailedAttempts((count) => count + 1);
  };
}
