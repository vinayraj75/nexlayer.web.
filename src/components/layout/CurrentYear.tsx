"use client";

import { useEffect, useState } from "react";

/** Renders the current year. Starts from the build year (no hydration mismatch), then updates on the client. */
export function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return <>{year}</>;
}
