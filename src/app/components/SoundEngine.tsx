import { createContext, useContext, useCallback, useRef, useEffect, useState } from "react";

interface SoundContextType {
  playHover: () => void;
  playClick: () => void;
  playTransition: () => void;
  playShutter: () => void;
  playTapeHiss: () => void;
  stopTapeHiss: () => void;
  isMuted: boolean;
  toggleMute: () => void;
}

const SoundContext = createContext<SoundContextType | null>(null);

// Generate sounds with Web Audio API - no external files needed
function createAudioContext() {
  try {
    return new (window.AudioContext || (window as any).webkitAudioContext)();
  } catch {
    return null;
  }
}

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const ctxRef = useRef<AudioContext | null>(null);
  const hissNodeRef = useRef<{ source: AudioBufferSourceNode; gain: GainNode } | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const mutedRef = useRef(false);

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = createAudioContext();
    }
    if (ctxRef.current?.state === "suspended") {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  // Subtle click / hover sound - short noise burst
  const playHover = useCallback(() => {
    if (mutedRef.current) return;
    const ctx = getCtx();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    filter.type = "highpass";
    filter.frequency.value = 3000;

    osc.type = "square";
    osc.frequency.value = 80;

    gain.gain.setValueAtTime(0.015, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.04);
  }, [getCtx]);

  const playClick = useCallback(() => {
    if (mutedRef.current) return;
    const ctx = getCtx();
    if (!ctx) return;

    // Film projector click
    const bufferSize = ctx.sampleRate * 0.06;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Sharp transient + quick decay
    for (let i = 0; i < bufferSize; i++) {
      const t = i / ctx.sampleRate;
      data[i] = (Math.random() * 2 - 1) * Math.exp(-t * 80) * 0.12;
      if (i < 10) data[i] += (Math.random() * 2 - 1) * 0.2;
    }

    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 2000;
    filter.Q.value = 2;

    source.buffer = buffer;
    source.connect(filter);
    filter.connect(ctx.destination);
    source.start(ctx.currentTime);
  }, [getCtx]);

  // Camera shutter - mechanical click
  const playShutter = useCallback(() => {
    if (mutedRef.current) return;
    const ctx = getCtx();
    if (!ctx) return;

    const bufferSize = ctx.sampleRate * 0.15;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Double click (shutter open + close)
    for (let i = 0; i < bufferSize; i++) {
      const t = i / ctx.sampleRate;
      const click1 = Math.exp(-t * 120) * (Math.random() * 2 - 1) * 0.15;
      const click2 = (t > 0.04 ? Math.exp(-(t - 0.04) * 100) * (Math.random() * 2 - 1) * 0.1 : 0);
      data[i] = click1 + click2;
    }

    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    gain.gain.value = 0.8;

    source.buffer = buffer;
    source.connect(gain);
    gain.connect(ctx.destination);
    source.start(ctx.currentTime);
  }, [getCtx]);

  // Page transition - whoosh
  const playTransition = useCallback(() => {
    if (mutedRef.current) return;
    const ctx = getCtx();
    if (!ctx) return;

    const duration = 0.3;
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const t = i / ctx.sampleRate;
      const envelope = Math.sin(Math.PI * t / duration);
      data[i] = (Math.random() * 2 - 1) * envelope * 0.04;
    }

    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(200, ctx.currentTime);
    filter.frequency.linearRampToValueAtTime(1200, ctx.currentTime + duration);
    filter.Q.value = 1;

    source.buffer = buffer;
    source.connect(filter);
    filter.connect(ctx.destination);
    source.start(ctx.currentTime);
  }, [getCtx]);

  // Tape hiss - continuous noise
  const playTapeHiss = useCallback(() => {
    if (mutedRef.current) return;
    const ctx = getCtx();
    if (!ctx) return;
    if (hissNodeRef.current) return; // already playing

    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.008;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 4000;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 0.5);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(ctx.currentTime);

    hissNodeRef.current = { source, gain };
  }, [getCtx]);

  const stopTapeHiss = useCallback(() => {
    if (hissNodeRef.current) {
      const ctx = getCtx();
      if (ctx) {
        hissNodeRef.current.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
        const node = hissNodeRef.current;
        setTimeout(() => {
          try { node.source.stop(); } catch {}
        }, 400);
      }
      hissNodeRef.current = null;
    }
  }, [getCtx]);

  const toggleMute = useCallback(() => {
    setIsMuted(prev => {
      mutedRef.current = !prev;
      if (!prev) {
        // Muting - stop any active hiss
        stopTapeHiss();
      }
      return !prev;
    });
  }, [stopTapeHiss]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopTapeHiss();
      if (ctxRef.current) {
        ctxRef.current.close();
      }
    };
  }, [stopTapeHiss]);

  return (
    <SoundContext.Provider
      value={{
        playHover,
        playClick,
        playTransition,
        playShutter,
        playTapeHiss,
        stopTapeHiss,
        isMuted,
        toggleMute,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    // Return no-ops when outside provider
    return {
      playHover: () => {},
      playClick: () => {},
      playTransition: () => {},
      playShutter: () => {},
      playTapeHiss: () => {},
      stopTapeHiss: () => {},
      isMuted: false,
      toggleMute: () => {},
    };
  }
  return ctx;
}
