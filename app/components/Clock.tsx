"use client";

import { useState, useEffect } from "react";

export default function Clock() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-full border border-slate-700">
        <span className="text-yellow-400">🕒</span>
        <span className="text-sm text-white font-medium">
        {currentTime.toLocaleTimeString("pt-BR")}
        </span>
    </div>
  );
}