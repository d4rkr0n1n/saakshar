"use client";

import { useEffect, useState, type FormEvent } from "react";
import { pledgeOptions } from "@/lib/content";
import { drawPledgeCard } from "@/lib/pledgeCard";

type Pledge = { name: string; picks: number[]; at: number };
const KEY = "saakshar-pledge";

export function PledgeForm() {
  const [name, setName] = useState("");
  const [picks, setPicks] = useState<number[]>([]);
  const [saved, setSaved] = useState<Pledge | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Restore a pledge made earlier on this device.
  useEffect(() => {
    try {
      const p = JSON.parse(localStorage.getItem(KEY) || "null") as Pledge | null;
      if (p && Array.isArray(p.picks)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage
        setName(p.name || "");
        setPicks(p.picks.filter((i) => i >= 0 && i < pledgeOptions.length));
        setSaved(p);
      }
    } catch {}
  }, []);

  const toggle = (i: number) => setPicks((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i].sort()));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!picks.length) {
      setError("Pick at least one thing. You got this.");
      setSaved(null);
      return;
    }
    setError("");
    const p = { name: name.trim().slice(0, 40), picks, at: Date.now() };
    try {
      localStorage.setItem(KEY, JSON.stringify(p));
    } catch {
      setError("Couldn’t save on this device. Check your browser storage settings and try again.");
      setSaved(null);
      return;
    }
    setSaved(p);
  };

  const download = async () => {
    if (!saved) return;
    setBusy(true);
    try {
      const blob = await drawPledgeCard(saved.name, saved.picks.map((i) => pledgeOptions[i]).filter(Boolean), saved.at);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "saakshar-pledge-card.png";
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="rounded-md border-2 border-[#1a1a2e] bg-paper p-6 text-ink shadow-hard-fixed">
      <h3 className="mb-2 font-display text-[28px] leading-9">Lock in your pledge</h3>
      <p className="mb-4 text-small text-muted">What are you doing this month? Pick one or more.</p>

      <label htmlFor="pname" className="mb-2 block font-bold">
        Your first name (optional, no pressure)
      </label>
      <input
        id="pname"
        type="text"
        autoComplete="given-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="mb-4 min-h-12 w-full rounded-md border-2 border-ink bg-paper px-3 py-2.5 text-body text-ink"
      />

      <fieldset className="mb-4">
        <legend className="mb-2 font-bold">This month I’ll…</legend>
        {pledgeOptions.map((o, i) => (
          <label key={o} htmlFor={`opt${i}`} className="flex min-h-11 items-center gap-3">
            <input
              id={`opt${i}`}
              type="checkbox"
              checked={picks.includes(i)}
              onChange={() => toggle(i)}
              className="size-[22px] flex-none accent-navy"
            />
            {o}
          </label>
        ))}
      </fieldset>

      <p role="alert" className="mb-2 min-h-5 text-small text-error">
        {error}
      </p>
      <button
        type="submit"
        className="press inline-flex min-h-12 cursor-pointer items-center rounded-md border-2 border-[#1a1a2e] bg-saffron px-5 py-2.5 font-bold text-on-saffron"
      >
        Lock it in
      </button>

      <div role="status">
        {saved && (
          <div className="mt-4 rounded-md border-2 border-ink border-l-8 border-l-green bg-line px-4 py-3">
            <strong>{saved.name ? `You’re a real one, ${saved.name}.` : "You’re a real one."}</strong>
            <p className="mt-1">
              You pledged to: {saved.picks.map((i) => pledgeOptions[i]?.toLowerCase()).join("; ")}. Your pledge stays on this
              device only, as a reminder to yourself. We don’t send it anywhere.
            </p>
            <button
              type="button"
              onClick={download}
              disabled={busy}
              className="press mt-3 inline-flex min-h-12 cursor-pointer items-center rounded-md border-2 border-[#1a1a2e] bg-navy px-5 py-2.5 font-bold text-paper disabled:cursor-wait"
            >
              {busy ? "Making your card…" : "Download your pledge card"}
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
