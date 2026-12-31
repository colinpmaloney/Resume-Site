"use client";

import { useEffect, useRef, useState } from "react";

// A scripted exchange in the style of the ReceptaDesk demo. Names are made up.
const OPENING =
  "Hi, this is Bright Spine Chiropractic. Sorry we missed your call! I can help right here over text. What did you need?";
const TURNS = [
  ["I wanted to book an adjustment. My neck has been so stiff.", "Happy to help with that. Have you been in to see us before, or are you a new patient?"],
  ["I'm new", "Welcome! For a new patient visit I have Wednesday at 4:00pm or Friday at 11:15am open. Which works better for you?"],
  ["Friday works", "Can I grab your full name to lock it in?"],
  ["Marcus Lee", "You're booked, Marcus. Friday at 11:15am with Dr. Reyes. I'll text you a reminder the day before."],
];

export default function TextThread() {
  const [sent, setSent] = useState(1);
  const [typing, setTyping] = useState(false);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!typing) return;
    const timer = setTimeout(() => setTyping(false), 900);
    return () => clearTimeout(timer);
  }, [typing]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [sent, typing]);

  const next = TURNS[sent];

  return (
    <div className="phone">
      <header>
        <b>Bright Spine Chiropractic</b>
        <span>Missed call, 9:47 PM</span>
      </header>
      <div className="log" ref={log} role="log" aria-label="Sample text conversation" tabIndex={0}>
        <p className="them">{OPENING}</p>
        {TURNS.slice(0, sent).map(([patient, reply], i) => (
          <div key={patient}>
            <p className="me">{patient}</p>
            {typing && i === sent - 1 ? (
              <p className="them typing" aria-label="Typing"><i /><i /><i /></p>
            ) : (
              <p className="them">{reply}</p>
            )}
          </div>
        ))}
      </div>
      {next ? (
        <button disabled={typing} onClick={() => { setSent(sent + 1); setTyping(true); }}>
          <span>{next[0]}</span>
          <b>Send</b>
        </button>
      ) : (
        <button disabled={typing} onClick={() => setSent(0)}>
          <span>Booked without a phone call</span>
          <b>Replay</b>
        </button>
      )}
    </div>
  );
}
