// Mom's very first text: caps lock stuck on, food check included,
// and a confession about where the first draft actually went.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const bursts = [
  "HI HONEY ITS MOM I CAN TEXT NOW.",
  "ARE YOU EATING?",
  "I typed this into Google first and it showed me soup.",
];

const text = bursts.join(" ");

// Mom-text sanity checks: fits the 120-char gate, still sounds like a
// beginner (shouting caps up front), and keeps the soup punchline last.
function checkMomVoice(message: string, parts: string[]): void {
  if (message.length > 120)
    throw new Error(`text is ${message.length} chars, gate allows at most 120`);
  if (parts[0] !== parts[0].toUpperCase())
    throw new Error("mom has not found the caps lock key yet; opener must shout");
  if (!message.endsWith("soup."))
    throw new Error("the Google-soup confession has to land as the final beat");
}
checkMomVoice(text, bursts);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, text + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(text);
