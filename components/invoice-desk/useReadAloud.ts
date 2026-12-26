import { useEffect, useState } from "react";
import type { Lang } from "./text";

const LOCALE: Record<Lang, string> = { en: "en-US", es: "es-MX", vi: "vi-VN" };

/**
 * Reads the current question aloud, and each new one after it, using the
 * voices on the visitor's device. Unavailable when there is no voice for the
 * language, because a wrong-language voice is worse than none.
 */
export function useReadAloud(words: string, lang: Lang) {
  const [on, setOn] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    const speech = window.speechSynthesis;
    if (!speech) return;
    const load = () => setVoices(speech.getVoices());
    load();
    speech.addEventListener("voiceschanged", load);
    return () => {
      speech.removeEventListener("voiceschanged", load);
      speech.cancel();
    };
  }, []);

  const spoken = voices.filter((v) => v.lang.toLowerCase().startsWith(lang));
  const voice =
    spoken.find((v) => v.lang.replace("_", "-") === LOCALE[lang]) ??
    (spoken[0] as (typeof spoken)[0] | undefined);

  useEffect(() => {
    const speech = window.speechSynthesis;
    if (!speech) return;
    speech.cancel();
    if (!on || !voice) return;
    const line = new SpeechSynthesisUtterance(words);
    line.voice = voice;
    line.lang = voice.lang;
    speech.speak(line);
  }, [on, voice, words]);

  return { available: Boolean(voice), on, toggle: () => setOn(!on) };
}
