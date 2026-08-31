"use client";

import { useEffect, useState } from "react";

export default function Clock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="flex items-center gap-2 text-muted tabular-nums">
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-green shadow-[0_0_6px_#3FB950]" />
      {time || "--:--"}
    </span>
  );
}
