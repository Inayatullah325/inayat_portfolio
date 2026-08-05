import { useEffect, useState } from "react";

export function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-500 ${
        done ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="grid place-items-center gap-4">
        <span className="brand-gradient grid h-14 w-14 animate-pulse place-items-center rounded-2xl font-display text-lg font-semibold text-primary-foreground">
          IU
        </span>
        <span className="h-1 w-28 overflow-hidden rounded-full bg-muted">
          <span className="brand-gradient block h-full w-1/2 animate-[slide-in-right_1s_ease-in-out_infinite]" />
        </span>
      </div>
    </div>
  );
}
