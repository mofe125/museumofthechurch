import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import song from "@/assets/rejoice_in_the_lord.mp3.asset.json";

export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.25;
    audio.play().catch(() => { /* Browsers may require the sound button first. */ });
  }, []);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    setFailed(false);
    try {
      await audio.play();
    } catch {
      setFailed(true);
    }
  }

  const label = playing ? "Pause background music" : "Play background music";
  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2">
      <audio ref={audioRef} src={song.url} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
      {failed && <p role="status" className="rounded-md border bg-background px-3 py-2 text-xs text-foreground">Music unavailable. Try again.</p>}
      <Button type="button" variant="outline" size="icon" onClick={toggleMusic} aria-label={label} aria-pressed={playing} title={label} className="h-11 w-11 rounded-full shadow-soft">
        {playing ? <Volume2 /> : <VolumeX />}
      </Button>
    </div>
  );
}