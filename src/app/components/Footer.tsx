"use client";

import React, { useEffect, useState } from "react";

export default function Footer() {
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      setLocalTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 30_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="border-t border-zinc-800/80 pt-6 pb-10 mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-zinc-500">
      <p>© {new Date().getFullYear()} Vedant Kanekar</p>

      <div className="flex items-center gap-4">
        {localTime && (
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/80" />
            IN · {localTime} IST
          </span>
        )}
        <span className="hidden sm:inline text-zinc-600">·</span>
        <span className="hidden sm:inline">Press ⌘K for menu</span>
      </div>
    </footer>
  );
}
