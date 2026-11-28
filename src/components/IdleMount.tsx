"use client";

import { useEffect, useState } from "react";

type IdleCallbackHandle = number;
type IdleRequestOptions = { timeout?: number };
type IdleCallback = (deadline: { didTimeout: boolean; timeRemaining(): number }) => void;

/**
 * Defer mounting children until the browser is idle (or a fallback timeout),
 * so expensive work (three.js scene init) doesn't block first paint or the
 * main thread during load.
 */
export function IdleMount({ children, delayMs = 500, className }: {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: IdleCallback, opts?: IdleRequestOptions) => IdleCallbackHandle;
      cancelIdleCallback?: (handle: IdleCallbackHandle) => void;
    };
    let cancelled = false;
    const finish = () => {
      if (!cancelled) setReady(true);
    };
    let handle: IdleCallbackHandle | ReturnType<typeof setTimeout> | null = null;

    if (typeof w.requestIdleCallback === "function") {
      handle = w.requestIdleCallback(() => setTimeout(finish, 0), { timeout: delayMs + 1000 });
    } else {
      handle = setTimeout(finish, delayMs);
    }

    return () => {
      cancelled = true;
      if (handle !== null) {
        if (typeof w.cancelIdleCallback === "function" && typeof handle === "number") w.cancelIdleCallback(handle);
        else clearTimeout(handle as ReturnType<typeof setTimeout>);
      }
    };
  }, [delayMs]);

  return <div className={className}>{ready && children}</div>;
}
