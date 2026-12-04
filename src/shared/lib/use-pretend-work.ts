"use client";

import { useEffect, useState } from "react";

export function usePretendWork(milliseconds: number) {
  const [working, setWorking] = useState(false);

  useEffect(() => {
    if (!working) return;

    const finish = window.setTimeout(() => {
      setWorking(false);
    }, milliseconds);

    return () => {
      window.clearTimeout(finish);
    };
  }, [working, milliseconds]);

  const startWork = () => {
    setWorking(true);
  };

  return [working, startWork] as const;
}
