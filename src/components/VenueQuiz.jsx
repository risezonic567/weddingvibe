"use client";
import { useState } from "react";

const STEPS = [
  { key: "city", title: "Which city are you planning your wedding in?", options: ["Delhi NCR", "Jaipur", "Udaipur", "Goa", "Jim Corbett", "Other city"] },
  { key: "guests", title: "How many guests are you expecting?", options: ["Up to 100", "100 - 300", "300 - 500", "500+"] },
  { key: "budget", title: "What is your venue budget?", options: ["2 - 5 lakh", "5 - 10 lakh", "10 - 20 lakh", "20 lakh+", "Not decided yet"] },
  { key: "date", title: "When are you planning the wedding?", options: ["Jan - Mar", "Apr - Jun", "Jul - Sep", "Oct - Dec", "Flexible"] },
];
const LISTED = ["Delhi NCR", "Jaipur", "Udaipur", "Goa", "Jim Corbett"];
const WHATSAPP = "91XXXXXXXXXX"; // apna number daalo (country code ke saath, + ke bina)

export default function VenueQuiz({ source = "quiz", defaultCity, heading, description }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(() => defaultCity ? { city: defaultCity } : {});
  const [otherMode, setOtherMode] = useState(false);
  const [otherCity, setOtherCity] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const activeSteps = defaultCity ? STEPS.slice(1) : STEPS;
  const total = activeSteps.length + 1;
  const progress = done ? 100 : ((step + 1) / total) * 100;

  const reset = () => {
    setStep(0); setAnswers(defaultCity ? { city: defaultCity } : {}); setOtherMode(false); setOtherCity("");
    setName(""); setPhone(""); setError(""); setDone(false);
  };

  const pick = (value) => {
    if (value === "Other city") { setOtherMode(true); return; }
    setAnswers((a) => ({ ...a, [activeSteps[step].key]: value }));
    setStep((s) => s + 1);
    setError("");
  };

  const saveOther = () => {
    if (!otherCity.trim()) return setError("Please enter a city name.");
    setAnswers((a) => ({ ...a, city: otherCity.trim() }));
    setOtherMode(false);
    setStep(1);
    setError("");
  };

  const submit = async () => {
    if (!name.trim()) return setError("Please enter your name.");
    if (!/^[0-9]{10}$/.test(phone)) return setError("Enter a valid 10 digit phone number.");
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...answers, name, phone, source }),
      });
      if (!res.ok) throw new Error();
      setDone(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const btn =
    "rounded-lg border border-[#C6A15B]/40 bg-white px-3 py-3 text-sm text-[#0C2E16] transition hover:border-[#C6A15B] hover:bg-[#C6A15B]/10";
  const input =
    "w-full rounded-lg border border-neutral-300 px-3 py-3 text-sm text-[#0C2E16] outline-none focus:border-[#C6A15B]";

  if (!open) {
    return (
      <section className="mx-auto my-10 max-w-5xl px-4">
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-[#0C2E16] px-6 py-10 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h3 className="text-2xl font-semibold text-white">
              {heading || "Find the perfect venue for your budget"}
            </h3>
            <p className="mt-1 text-sm text-white/70">
              {description || "Not finding what you need? Answer 4 quick questions and we will suggest the best options."}
            </p>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="rounded-full bg-[#C6A15B] px-8 py-3 font-medium text-[#0C2E16] transition hover:brightness-110"
          >
            Get started
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto my-10 max-w-xl px-4">
      <div className="rounded-2xl border border-[#C6A15B]/40 bg-white p-6 shadow-sm">
        <div className="mb-2 flex items-center justify-between text-xs text-neutral-500">
          <span>{done ? "Done" : `Step ${step + 1} of ${total}`}</span>
          {step > 0 && !done && (
            <button onClick={() => { setStep((s) => s - 1); setOtherMode(false); setError(""); }} className="hover:text-[#0C2E16]">
              Back
            </button>
          )}
        </div>
        <div className="mb-5 h-1.5 w-full rounded-full bg-neutral-100">
          <div className="h-1.5 rounded-full bg-[#C6A15B] transition-all" style={{ width: `${progress}%` }} />
        </div>

        {done ? (
          <div className="space-y-4 text-center">
            <h3 className="text-xl font-semibold text-[#0C2E16]">Thank you, {name}!</h3>
            <p className="text-sm text-neutral-600">
              {LISTED.includes(answers.city)
                ? `Our team will share the best venues in ${answers.city} for your budget shortly.`
                : `We will send you venue options in ${answers.city} on WhatsApp within 24 hours.`}
            </p>
            <a
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi, I need a wedding venue in ${answers.city}.`)}`}
              target="_blank" rel="noreferrer"
              className="block rounded-lg bg-[#0C2E16] px-4 py-3 text-sm font-medium text-white"
            >
              Chat on WhatsApp now
            </a>
            <button onClick={reset} className="text-xs text-neutral-500 underline">Start again</button>
          </div>
        ) : step < activeSteps.length ? (
          otherMode ? (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-[#0C2E16]">Which city are you looking at?</h3>
              <input className={input} placeholder="Enter city name" value={otherCity} onChange={(e) => { setOtherCity(e.target.value); setError(""); }} />
              <button onClick={saveOther} className="w-full rounded-lg bg-[#0C2E16] px-4 py-3 text-sm font-medium text-white">Continue</button>
            </div>
          ) : (
            <div>
              <h3 className="mb-4 text-lg font-semibold text-[#0C2E16]">{activeSteps[step].title}</h3>
              <div className="grid grid-cols-2 gap-3">
                {activeSteps[step].options.map((o) => (
                  <button key={o} onClick={() => pick(o)} className={btn}>{o}</button>
                ))}
              </div>
            </div>
          )
        ) : (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-[#0C2E16]">Your options are ready. Where should we send them?</h3>
            <input className={input} placeholder="Your name" value={name} onChange={(e) => { setName(e.target.value); setError(""); }} />
            <input className={input} placeholder="10 digit phone number" inputMode="numeric" maxLength={10} value={phone} onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "")); setError(""); }} />
            <button onClick={submit} disabled={loading} className="w-full rounded-lg bg-[#0C2E16] px-4 py-3 text-sm font-medium text-white disabled:opacity-60">
              {loading ? "Sending..." : "Show my options"}
            </button>
          </div>
        )}

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      </div>
    </section>
  );
}
