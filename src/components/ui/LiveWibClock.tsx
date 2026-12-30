"use client";

import { useEffect, useState } from "react";

interface LiveWibClockProps {
  className?: string;
  showPrefix?: boolean;
}

function formatWibTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

export function LiveWibClock({
  className = "",
  showPrefix = false,
}: LiveWibClockProps) {
  const [timeString, setTimeString] = useState<string>("--:--:--");

  useEffect(() => {
    const update = () => setTimeString(formatWibTime(new Date()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={`font-mono tabular-nums ${className}`} aria-label="Current Bondowoso time in WIB">
      {showPrefix ? "LOCAL " : ""}
      {timeString} WIB
    </span>
  );
}
