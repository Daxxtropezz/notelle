"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { ExternalMusic } from "@/lib/externalMusic";
import { externalMusicEmbedUrl, externalMusicLabel, originalMusicUrl } from "@/lib/externalMusic";

type Props = { music: ExternalMusic; compact?: boolean; autoStart?: boolean };
type YouTubePlayer = {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  getPlayerState(): number;
  setVolume(volume: number): void;
  destroy(): void;
};
type YouTubeAPI = {
  Player: new (element: HTMLElement, options: {
    width: string;
    height: string;
    videoId: string;
    playerVars: Record<string, number | string>;
    events: {
      onReady: (event: { target: YouTubePlayer }) => void;
      onStateChange: (event: { data: number }) => void;
      onAutoplayBlocked?: (event?: { target?: YouTubePlayer }) => void;
      onError: () => void;
    };
  }) => YouTubePlayer;
};
type YouTubeWindow = Window & { YT?: YouTubeAPI; onYouTubeIframeAPIReady?: () => void };
let pendingYoutubeApi: Promise<YouTubeAPI> | null = null;
function loadYoutubeApi(): Promise<YouTubeAPI> {
  const win = window as YouTubeWindow;
  if (win.YT?.Player) return Promise.resolve(win.YT);
  if (pendingYoutubeApi) return pendingYoutubeApi;
  pendingYoutubeApi = new Promise<YouTubeAPI>((resolve, reject) => {
    const timeout = window.setTimeout(() => { pendingYoutubeApi = null; reject(new Error("YouTube player timed out.")); }, 15_000);
    const previousReady = win.onYouTubeIframeAPIReady;
    win.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      window.clearTimeout(timeout);
      if (win.YT?.Player) resolve(win.YT);
      else { pendingYoutubeApi = null; reject(new Error("YouTube player unavailable.")); }
    };
    if (!document.querySelector('script[data-dearplume-youtube="1"]')) {
      const script = document.createElement("script");
      script.dataset.dearplumeYoutube = "1";
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => { window.clearTimeout(timeout); pendingYoutubeApi = null; reject(new Error("Could not load YouTube.")); };
      document.head.appendChild(script);
    }
  });
  return pendingYoutubeApi;
}

/** Official embedded players only. YouTube's video viewport must remain visible.
 * The toolbar provides controls without covering YouTube's own player UI. */
export default function ExternalMusicPlayer({ music, compact = false, autoStart = false }: Props) {
  const [loaded, setLoaded] = useState(autoStart);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(50);
  const [playerError, setPlayerError] = useState("");
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [playingMuted, setPlayingMuted] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const mutedRetryRef = useRef(false);
  const retryTimerRef = useRef<number | null>(null);
  const provider = externalMusicLabel(music);

  // Fullscreen does not destroy or re-create the player. Native MP3 playback
  // is independent; third-party embeds may pause themselves when obscured.
  // We avoid programmatically resetting or pausing on the layout transition.

  useEffect(() => {
    if (!loaded || music.provider !== "youtube") return;
    let cancelled = false;
    loadYoutubeApi().then((api) => {
      if (cancelled || !hostRef.current) return;
      const player = new api.Player(hostRef.current, {
        width: "280", height: "200", videoId: music.id,
        // YouTube requires a playlist containing this video ID to loop one video.
        playerVars: { playsinline: 1, controls: 1, rel: 0, autoplay: autoStart ? 1 : 0, loop: 1, playlist: music.id, origin: window.location.origin },
        events: {
          onReady: ({ target }) => {
            if (cancelled) return;
            target.setVolume(volume);
            setReady(true);
            // Ask YouTube to begin only when visible. A browser may reject sound
            // autoplay. In that case the onAutoplayBlocked handler tries muted
            // playback instead and waits for the reader to enable sound.
            if (!autoStart) return;
            const attemptPlayback = () => {
              target.playVideo();
              if (retryTimerRef.current !== null) window.clearTimeout(retryTimerRef.current);
              // Some browsers silently refuse autoplay without emitting
              // onAutoplayBlocked. Check once, then retry muted if needed.
              retryTimerRef.current = window.setTimeout(() => {
                if (cancelled || mutedRetryRef.current || target.getPlayerState() === 1) return;
                mutedRetryRef.current = true;
                target.mute();
                setPlayingMuted(true);
                setAutoplayBlocked(true);
                target.playVideo();
              }, 1700);
            };
            const iframe = containerRef.current?.querySelector("iframe");
            if (iframe && typeof IntersectionObserver !== "undefined") {
              const observer = new IntersectionObserver((entries) => {
                if (entries.some((entry) => entry.intersectionRatio > 0.5)) {
                  observer.disconnect();
                  observerRef.current = null;
                  attemptPlayback();
                }
              }, { threshold: [0.51] });
              observerRef.current = observer;
              observer.observe(iframe);
            } else {
              attemptPlayback();
            }
          },
          onStateChange: ({ data }) => {
            if (cancelled) return;
            // Loop the same song even if the player ignores loop=1 at the end.
            // A user's manual Pause remains respected because it is not an ended state.
            if (data === 0) {
              const current = playerRef.current;
              current?.seekTo(0, true);
              current?.playVideo();
              return;
            }
            setPlaying(data === 1);
            if (data === 1 && !playerRef.current?.isMuted()) setAutoplayBlocked(false);
          },
          onAutoplayBlocked: (event) => {
            if (cancelled) return;
            setAutoplayBlocked(true);
            // Chrome allows muted autoplay on many devices even when audio is
            // denied. Try it only once to avoid a retry loop.
            const activePlayer = event?.target || playerRef.current;
            if (!mutedRetryRef.current && autoStart && activePlayer) {
              mutedRetryRef.current = true;
              activePlayer.mute();
              setPlayingMuted(true);
              activePlayer.playVideo();
            }
          },
          onError: () => { if (!cancelled) setPlayerError("This video cannot play here. Try Open on YouTube."); },
        },
      });
      playerRef.current = player;
    }).catch(() => { if (!cancelled) setPlayerError("Couldn't load the player. Try Open on YouTube."); });
    return () => {
      cancelled = true;
      observerRef.current?.disconnect();
      observerRef.current = null;
      if (retryTimerRef.current !== null) window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
      mutedRetryRef.current = false;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
    // Volume is set through an interaction below; don't reset the player on change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded, music.provider, music.id]);

  function togglePlayback() {
    const player = playerRef.current;
    if (!player || !ready) return;
    if (playing) player.pauseVideo(); else {
      // Direct interaction permits us to request audible playback again.
      player.unMute();
      setPlayingMuted(false);
      setAutoplayBlocked(false);
      player.playVideo();
    }
  }
  function changeVolume(next: number) {
    setVolume(next);
    if (next > 0 && playerRef.current?.isMuted()) {
      playerRef.current.unMute();
      setPlayingMuted(false);
      setAutoplayBlocked(false);
    }
    playerRef.current?.setVolume(next);
  }
  function enableSound() {
    const player = playerRef.current;
    if (!player) return;
    player.unMute();
    const audibleVolume = volume || 50;
    player.setVolume(audibleVolume);
    setVolume(audibleVolume);
    player.playVideo();
    setPlayingMuted(false);
    setAutoplayBlocked(false);
  }

  return (
    <section className={`external-music-player${compact ? " compact" : ""}`} aria-label={`${provider} background music`}>
      <div className="external-music-title"><Music2 size={17} /> <span>{provider} background music</span></div>
      {!loaded ? (
        <div className="external-music-gate">
          <button className="button secondary mini" type="button" onClick={() => setLoaded(true)}><Play size={15} /> Play {provider} music</button>
          <p>Starts a connection to {provider}. Sound may require a second tap because of your browser settings.</p>
        </div>
      ) : music.provider === "youtube" ? (
        <div className="external-music-body">
          <div className="external-music-toolbar">
            <button type="button" className="button secondary mini" onClick={togglePlayback} disabled={!ready} aria-label={playing ? "Pause YouTube music" : "Play YouTube music"}>
              {playing ? <Pause size={15} /> : <Play size={15} />} {playing ? "Pause" : "Play"}
            </button>
            <label className="external-volume-label" htmlFor={`youtube-volume-${music.id}`}>
              {volume ? <Volume2 size={17} /> : <VolumeX size={17} />}
              <input id={`youtube-volume-${music.id}`} aria-label="YouTube volume" type="range" min="0" max="100" value={volume} onChange={(event) => changeVolume(Number(event.target.value))} disabled={!ready}/>
              <span>{volume}%</span>
            </label>
          </div>
          <div className="youtube-small-viewport" ref={containerRef} aria-label="YouTube video player"><div ref={hostRef} /></div>
          {playerError && <p className="external-music-hint" role="alert">{playerError}</p>}
          {(playingMuted || autoplayBlocked) && (
            <div className="external-music-hint autoplay-notice" role="status">
              <p>{playingMuted ? "YouTube started muted because your browser blocked sound autoplay." : "Your browser blocked autoplay. You may need to press Play inside the video."}</p>
              <button className="button secondary mini enable-music-sound" type="button" onClick={enableSound} disabled={!ready}>
                <Volume2 size={15} /> Enable sound
              </button>
            </div>
          )}
          <p className="external-music-hint">YouTube loops the same song until paused. Starting with sound still depends on your browser settings.</p>
        </div>
      ) : (
        <div className="external-music-body">
          <iframe className="spotify-embed" src={externalMusicEmbedUrl(music)} title="Spotify music player" loading="lazy" allow="autoplay; encrypted-media; clipboard-write; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          <p className="external-music-hint">Use Spotify&apos;s player controls. Playback length and availability depend on Spotify.</p>
        </div>
      )}
      <a className="external-music-source" href={originalMusicUrl(music)} target="_blank" rel="noopener noreferrer"><ExternalLink size={13} /> Open on {provider}</a>
    </section>
  );
}
