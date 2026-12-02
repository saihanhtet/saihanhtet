"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyBio({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="copy-btn"
      onClick={() => {
        navigator.clipboard?.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        });
      }}
    >
      {done ? <Check /> : <Copy />}
      {done ? "Copied" : "Copy bio"}
    </button>
  );
}
