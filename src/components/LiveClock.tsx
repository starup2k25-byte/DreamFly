import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

export function LiveClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2 text-white bg-white/10 px-3 py-2 rounded-lg backdrop-blur-md">
      <Clock className="size-4" />
      <span className="text-sm">
        {time.toLocaleTimeString()}
      </span>
    </div>
  );
}
