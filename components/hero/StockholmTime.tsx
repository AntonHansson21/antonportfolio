"use client";

import { useEffect, useState } from "react";

export default function StockholmTime() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString("sv-SE", {
          timeZone: "Europe/Stockholm",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <span
      className="text-xs font-mono tracking-widest tabular-nums"
      style={{ color: "var(--color-muted)", opacity: 0.7 }}
      title="Stockholm local time"
    >
      {time} CET
    </span>
  );
}
