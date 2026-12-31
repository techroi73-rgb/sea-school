"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Play, Pause, RotateCcw, X } from "lucide-react";
import narrationData from "@/lib/narration.json";

type NarrationEntry = {
  id: string;
  label: string;
  text: string;
};

const SECTIONS: NarrationEntry[] = narrationData;

export function ScoutGuide() {
  const [open, setOpen] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");
  const [localVoice, setLocalVoice] = useState<SpeechSynthesisVoice | null>(
    null,
  );
  const [speechSupported, setSpeechSupported] = useState(false);

  const completedRef = useRef<Set<string>>(new Set());
  const dwellTimerRef = useRef<number | null>(null);
  const tokenRef = useRef(0);
  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;

  const activeEntry =
    SECTIONS.find((s) => s.id === activeId) ?? SECTIONS[0];

  const stopSpeech = useCallback(() => {
    tokenRef.current += 1;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setPaused(false);
  }, []);

  // Discover only localService === true voices (zero remote TTS)
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    const pickVoice = () => {
      const voices = synth.getVoices().filter((v) => v.localService);
      if (!voices.length) {
        setSpeechSupported(false);
        return;
      }
      setSpeechSupported(true);
      const preferred =
        voices.find((v) => /en[-_]IN/i.test(v.lang)) ??
        voices.find((v) => /^en/i.test(v.lang)) ??
        voices[0];
      setLocalVoice(preferred ?? null);
    };
    pickVoice();
    synth.addEventListener?.("voiceschanged", pickVoice);
    return () => synth.removeEventListener?.("voiceschanged", pickVoice);
  }, []);

  const speakEntry = useCallback(
    (entry: NarrationEntry, markCompleted = true) => {
      if (
        typeof window === "undefined" ||
        !("speechSynthesis" in window) ||
        !localVoice
      ) {
        return;
      }
      const synth = window.speechSynthesis;
      synth.cancel();
      const myToken = ++tokenRef.current;
      const utter = new SpeechSynthesisUtterance(entry.text);
      utter.voice = localVoice;
      utter.rate = 0.98;
      utter.pitch = 1.04;
      utter.onstart = () => {
        if (tokenRef.current === myToken) {
          setSpeaking(true);
          setPaused(false);
        }
      };
      utter.onend = () => {
        if (tokenRef.current === myToken) {
          setSpeaking(false);
          setPaused(false);
          if (markCompleted) completedRef.current.add(entry.id);
        }
      };
      utter.onerror = () => {
        if (tokenRef.current === myToken) {
          setSpeaking(false);
          setPaused(false);
        }
      };
      synth.speak(utter);
    },
    [localVoice],
  );

  // Stop speech when tab hides, menu/video modal opens, or unmount
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) stopSpeech();
    };
    const onDialogOpen = () => stopSpeech();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("sea:stop-narration", onDialogOpen);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("sea:stop-narration", onDialogOpen);
      stopSpeech();
    };
  }, [stopSpeech]);

  // Track active section with ~650ms dwell
  useEffect(() => {
    const elements = SECTIONS.map((s) =>
      document.querySelector(`[data-scout-section="${s.id}"]`),
    ).filter(Boolean) as Element[];
    if (!elements.length) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.getAttribute("data-scout-section");
          if (id) visibleRatios.set(id, e.isIntersecting ? e.intersectionRatio : 0);
        }

        let bestId = activeIdRef.current;
        let bestScore = -1;
        const viewportMid = window.innerHeight / 2;

        for (const el of elements) {
          const id = el.getAttribute("data-scout-section") || "";
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio <= 0) continue;
          const rect = el.getBoundingClientRect();
          const midDist = Math.abs(rect.top + rect.height / 2 - viewportMid);
          const score = ratio * 1000 - midDist * 0.25;
          if (score > bestScore) {
            bestScore = score;
            bestId = id;
          }
        }

        if (bestId && bestId !== activeIdRef.current) {
          if (dwellTimerRef.current) window.clearTimeout(dwellTimerRef.current);
          dwellTimerRef.current = window.setTimeout(() => {
            setActiveId(bestId);
            if (voiceEnabled && !completedRef.current.has(bestId)) {
              const target = SECTIONS.find((s) => s.id === bestId);
              if (target) speakEntry(target);
            }
          }, 650);
        }
      },
      { threshold: [0.15, 0.4, 0.65] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      if (dwellTimerRef.current) window.clearTimeout(dwellTimerRef.current);
    };
  }, [voiceEnabled, speakEntry]);

  function handleEnableVoice() {
    if (!voiceEnabled) {
      setVoiceEnabled(true);
      setOpen(true);
      if (speechSupported) speakEntry(activeEntry);
    } else {
      setVoiceEnabled(false);
      stopSpeech();
    }
  }

  function handlePlayPause() {
    if (!speechSupported) return;
    const synth = window.speechSynthesis;
    if (speaking && !paused) {
      synth.pause();
      setPaused(true);
    } else if (speaking && paused) {
      synth.resume();
      setPaused(false);
    } else {
      setVoiceEnabled(true);
      speakEntry(activeEntry, false);
    }
  }

  return (
    <aside
      aria-label="SEA Scout Campus Guide"
      className={`scout-dock ${speaking && !paused ? "is-speaking" : ""}`}
    >
      {open && (
        <div className="scout-panel" role="region" aria-live="polite">
          <div className="scout-panel-head">
            <div className="flex items-center gap-2">
              <span className="scout-badge-dot" aria-hidden="true" />
              <strong>SEA Scout · {activeEntry.label}</strong>
              {speaking && !paused && (
                <span className="scout-bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              )}
            </div>
            <button
              type="button"
              className="scout-icon-btn"
              aria-label="Close guide captions"
              onClick={() => setOpen(false)}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="scout-caption">{activeEntry.text}</p>

          <div className="scout-controls">
            <button
              type="button"
              className="scout-ctrl-btn"
              onClick={handleEnableVoice}
              aria-pressed={voiceEnabled}
            >
              {voiceEnabled ? (
                <>
                  <VolumeX className="w-3.5 h-3.5" /> Mute voice
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" /> Enable voice
                </>
              )}
            </button>

            {speechSupported && (
              <>
                <button
                  type="button"
                  className="scout-ctrl-btn"
                  onClick={handlePlayPause}
                  aria-label={speaking && !paused ? "Pause narration" : "Play narration"}
                >
                  {speaking && !paused ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  className="scout-ctrl-btn"
                  onClick={() => {
                    setVoiceEnabled(true);
                    speakEntry(activeEntry, false);
                  }}
                  aria-label="Replay section narration"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        className="scout-fab"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Toggle SEA Scout campus guide"
      >
        <span className="scout-fab-avatar">
          <Image
            src="/robot-scout.png"
            alt="SEA Scout"
            width={44}
            height={44}
          />
        </span>
        <span className="scout-fab-label">
          <strong>SEA Scout</strong>
          <small>{voiceEnabled ? "Voice on" : "Campus guide"}</small>
        </span>
      </button>
    </aside>
  );
}
