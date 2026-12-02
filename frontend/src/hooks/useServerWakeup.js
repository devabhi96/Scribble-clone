import { useEffect, useRef, useState } from "react";
import { API_BASE } from "../auth.js";

const ESTIMATED_WAKE_SECONDS = 60;   // only for the countdown UI
const SHOW_BANNER_AFTER_MS = 1500;   // fast server = user never sees banner
const PING_TIMEOUT_MS = 8000;
const RETRY_DELAY_MS = 2000;
const GIVE_UP_AFTER_MS = 180000;

export function useServerWakeup() {
  const [status, setStatus] = useState("checking"); // checking | waking | woke | ready | failed
  const [elapsed, setElapsed] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const startRef = useRef(0);

  useEffect(() => {
    let cancelled = false;
    startRef.current = Date.now();

    const bannerTimer = setTimeout(() => {
      if (!cancelled) setStatus((s) => (s === "checking" ? "waking" : s));
    }, SHOW_BANNER_AFTER_MS);

    const tick = setInterval(() => {
      if (!cancelled) setElapsed(Math.floor((Date.now() - startRef.current) / 1000));
    }, 500);

    const ping = async () => {
      while (!cancelled) {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), PING_TIMEOUT_MS);
        try {
          const res = await fetch(`${API_BASE}/api/health`, { signal: ctrl.signal, cache: "no-store" });
          clearTimeout(t);
          if (res.ok) {
            if (!cancelled) setStatus((s) => (s === "waking" ? "woke" : "ready"));
            return;
          }
        } catch {
          clearTimeout(t); // timeout / 502 while booting -> retry
        }
        if (Date.now() - startRef.current > GIVE_UP_AFTER_MS) {
          if (!cancelled) setStatus("failed");
          return;
        }
        await new Promise((r) => setTimeout(r, RETRY_DELAY_MS));
      }
    };
    ping();

    return () => {
      cancelled = true;
      clearTimeout(bannerTimer);
      clearInterval(tick);
    };
  }, [attempt]);

  return {
    status,
    isReady: status === "ready" || status === "woke",
    elapsed,
    estimate: ESTIMATED_WAKE_SECONDS,
    retry: () => {
      setStatus("checking");
      setElapsed(0);
      setAttempt((a) => a + 1);
    },
  };
}