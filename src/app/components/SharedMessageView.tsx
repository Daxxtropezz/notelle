"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Heart, KeyRound, LockKeyhole, RefreshCcw, Send, ShieldCheck, Sparkles, Music2, Maximize2, Minimize2 } from "lucide-react";
import type { SharePayload } from "@/types/share";
import { DEFAULT_SETTINGS, formatDate } from "@/lib/defaults";
import FlyingBackground from "./FlyingBackground";
import ExternalMusicPlayer from "./ExternalMusicPlayer";
import PhotoMemoryStack from "./PhotoMemoryStack";
import { themeStyle } from "@/lib/theme";
import { getNoteTheme, noteThemeVars } from "@/lib/noteThemes";
import { parseQuickShareHash } from "@/lib/quickShare";

export default function SharedMessageView() {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [salt, setSalt] = useState("");
  const [payload, setPayload] = useState<SharePayload | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [shownCharacters, setShownCharacters] = useState(0);
  const [animationCycle, setAnimationCycle] = useState(0);
  const [musicUrl, setMusicUrl] = useState("");
  const [musicError, setMusicError] = useState("");
  const [musicLoading, setMusicLoading] = useState(false);
  const [credentialsFromQr, setCredentialsFromQr] = useState(false);
  const messageScrollRef = useRef<HTMLDivElement>(null);
  const paperStageRef = useRef<HTMLElement>(null);
  const [fullscreenMode, setFullscreenMode] = useState<"off" | "native" | "fallback">("off");

  useEffect(() => {
    const readFragment = () => {
      const parts = parseQuickShareHash(window.location.hash);
      setToken(parts.token);
      setPassword(parts.password);
      setSalt(parts.salt);
      setCredentialsFromQr(Boolean(parts.password && parts.salt));
    };
    readFragment();
    window.addEventListener("hashchange", readFragment);
    return () => window.removeEventListener("hashchange", readFragment);
  }, []);

  useEffect(() => {
    if (!payload) return;
    const interval = window.setInterval(() => setShownCharacters((shown) => {
      if (shown >= payload.note.message.length) {
        window.clearInterval(interval);
        return shown;
      }
      return shown + 1;
    }), payload.appearance.typingSpeedMs);
    return () => window.clearInterval(interval);
  }, [payload, animationCycle]);

  useEffect(() => { return () => { if (musicUrl) URL.revokeObjectURL(musicUrl); }; }, [musicUrl]);

  // Fullscreen changes the paper layout without resetting the mounted soundtrack.
  // Actual background playback of provider embeds remains browser/provider-controlled.
  useEffect(() => {
    const syncFullscreen = () => {
      setFullscreenMode((mode) => {
        if (document.fullscreenElement === paperStageRef.current) return "native";
        return mode === "native" ? "off" : mode;
      });
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFullscreenMode((mode) => mode === "fallback" ? "off" : mode);
      }
    };
    document.addEventListener("fullscreenchange", syncFullscreen);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  async function togglePaperFullscreen() {
    if (fullscreenMode !== "off") {
      if (document.fullscreenElement === paperStageRef.current) {
        try { await document.exitFullscreen(); } catch { /* Return to the regular view anyway. */ }
      }
      setFullscreenMode("off");
      return;
    }
    const stage = paperStageRef.current;
    if (!stage) return;
    if (typeof stage.requestFullscreen === "function") {
      try {
        await stage.requestFullscreen();
        setFullscreenMode("native");
        return;
      } catch { /* Some mobile browsers don't implement the fullscreen API. */ }
    }
    setFullscreenMode("fallback");
  }

  // Keep new typing lines visible inside the paper without moving the page.
  // If the reader scrolls up to reread, do not pull them away from that spot.
  useEffect(() => {
    const column = messageScrollRef.current;
    if (!column) return;
    const distance = column.scrollHeight - column.scrollTop - column.clientHeight;
    if (distance < 90) column.scrollTop = column.scrollHeight;
  }, [shownCharacters]);

  const performUnlock = useCallback(async (nextToken: string, nextPassword: string, nextSalt: string) => {
    setIsLoading(true);
    setError("");
    try {
      const response = await fetch("/api/message-share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        referrerPolicy: "no-referrer",
        body: JSON.stringify({ action: "unlock", token: nextToken, password: nextPassword, accessSalt: nextSalt.trim() }),
      });
      const result: { payload?: SharePayload; error?: string } = await response.json();
      if (!response.ok || !result.payload) throw new Error(result.error || "Unable to unlock this note.");
      setShownCharacters(0);
      setPayload(result.payload);
      setMusicUrl("");
      setMusicError("");
      // Keep one music player mounted from unlock onward, with no collapse control.
      // YouTube may try autoplay, but the browser controls whether sound is allowed.
      if (result.payload.note.music) {
        setMusicLoading(true);
        try {
          const responseAudio = await fetch("/api/message-music", {
            method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store", referrerPolicy: "no-referrer",
            body: JSON.stringify({ token: nextToken, password: nextPassword, accessSalt: nextSalt.trim() }),
          });
          if (!responseAudio.ok) throw new Error("Could not load the attached soundtrack.");
          setMusicUrl(URL.createObjectURL(await responseAudio.blob()));
        } catch { setMusicError("The soundtrack could not load. You can still read the note."); }
        finally { setMusicLoading(false); }
      }
      if (!credentialsFromQr) {
        setPassword("");
        setSalt("");
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to unlock this note.");
      setCredentialsFromQr(false);
    } finally {
      setIsLoading(false);
    }
  }, [credentialsFromQr]);

  async function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await performUnlock(token, password, salt);
  }

  useEffect(() => {
    if (!token || !password || !salt || payload || isLoading || !credentialsFromQr) return;
    // Queue the stateful unlock outside the effect body. This also avoids
    // React 19's synchronous-setState-in-effect lint rule.
    const timer = window.setTimeout(() => { void performUnlock(token, password, salt); }, 0);
    return () => window.clearTimeout(timer);
  }, [token, password, salt, payload, isLoading, credentialsFromQr, performUnlock]);

  const appearance = payload?.appearance || DEFAULT_SETTINGS;
  const occasion = getNoteTheme(payload?.note.theme);
  const complete = payload ? shownCharacters >= payload.note.message.length : false;
  const sharedPhotos = payload?.note.photos?.length ? payload.note.photos : payload?.note.photoDataUrl ? [payload.note.photoDataUrl] : [];
  const sharedMainPhotoIndex = payload?.note.photos?.length ? (payload.note.mainPhotoIndex ?? 0) : 0;
  const isSideBySide = appearance.messagePlacement === "right" && Boolean(payload?.note.asciiArt);
  const isPhotoAbove = !isSideBySide && Boolean(payload?.note.asciiArt);
  const hasMusic = Boolean(payload?.note.externalMusic || payload?.note.music);
  const musicPlayer = payload?.note.externalMusic
    ? <ExternalMusicPlayer music={payload.note.externalMusic} autoStart />
    : payload?.note.music
      ? <div className="recipient-music"><div className="recipient-music-label"><Music2 size={17}/><span>Your little soundtrack: {payload.note.music.name}</span></div>{musicLoading ? <p>Preparing your music...</p> : musicUrl ? <audio controls loop preload="metadata" src={musicUrl} onLoadedMetadata={(event) => { event.currentTarget.volume = 0.5; }} aria-label="Background music — press play when ready"/> : <p>{musicError || "Soundtrack not available."}</p>}<small>Press play to listen while you read. Music loops until you pause it.</small></div>
      : null;

  // Render exactly one permanent floating player, with no separate Hide controls button.
  // YouTube keeps its official visible video and native playback controls.
  const musicDock = hasMusic ? (
    <div className="shared-music-dock floating-music-dock">
      <div className={`shared-music-dock-panel is-expanded ${payload?.note.externalMusic?.provider === "youtube" ? "youtube-dock" : "audio-dock"}`}>
        {musicPlayer}
      </div>
    </div>
  ) : null;

  return (
    <main className={`site-shell recipient-shell${payload ? " note-unlocked" : ""}`} style={{ ...themeStyle(occasion?.backgroundColor || appearance.backgroundColor, occasion?.flyingColor || appearance.flyingColor, occasion?.textColor || appearance.textColor), ...noteThemeVars(payload?.note.theme) } as CSSProperties}>
      <FlyingBackground appearance={appearance} />
      <div className="recipient-layout">
        <header className="recipient-header">
          <Link className="recipient-brand" href="/"><Heart size={24} fill="currentColor" /> notelle<span>✳</span></Link>
          <span><ShieldCheck size={14} /> a private little delivery</span>
        </header>

        {!payload ? (
          <section className="unlock-card">
            <div className="envelope-illustration">
              <span className="envelope-back">♡</span>
              <div className="envelope-front"><LockKeyhole size={32} /></div>
              <span className="floating-twinkle twinkle-one">✳</span>
              <span className="floating-twinkle twinkle-two">✦</span>
            </div>
            <span className="eyebrow">SOMETHING SPECIAL IS WAITING</span>
            <h1>Someone left you<br /><em>a little note.</em></h1>
            <p>{credentialsFromQr ? "Your QR code carried the secret access details. Opening your note now..." : "Only you and someone with the right secret words can open it."}</p>
            {token ? (
              <form className="unlock-form" onSubmit={unlock}>
                <label htmlFor="unlock-password">Your password</label>
                <div className="unlock-input-wrapper"><KeyRound size={17} /><input id="unlock-password" autoComplete="off" type="password" value={password} onChange={(event) => { setPassword(event.target.value); setCredentialsFromQr(false); }} placeholder="Type your secret password" minLength={12} required /></div>
                <label htmlFor="unlock-salt">Your access salt</label>
                <div className="unlock-input-wrapper"><Sparkles size={17} /><input id="unlock-salt" autoComplete="off" type="text" value={salt} onChange={(event) => { setSalt(event.target.value); setCredentialsFromQr(false); }} placeholder="Paste your access salt" required /></div>
                {credentialsFromQr && <p className="field-hint">This link came from a QR code with the credentials included in the private link fragment.</p>}
                {error && <p className="error-message" role="alert">{error}</p>}
                <button className="button primary full-width" type="submit" disabled={isLoading}><LockKeyhole size={17} /> {isLoading ? "Opening your note..." : "Unlock my little note"}</button>
              </form>
            ) : (
              <div className="error-message">This link is missing its share reference. Ask the sender for the full link.</div>
            )}
            <Link href="/" className="back-link"><ArrowLeft size={15} /> Make a note of your own</Link>
          </section>
        ) : (
          <section
            ref={paperStageRef}
            className={`shared-note-wrap${fullscreenMode === "fallback" ? " is-paper-fullscreen" : ""}`}
            data-music-provider={payload.note.externalMusic?.provider || (payload.note.music ? "mp3" : "none")}
            aria-label="Notelle letter reader"
          >
            <div className="shared-paper" data-occasion={payload.note.theme || "custom"}>
              <button
                type="button"
                className="paper-fullscreen-toggle"
                onClick={() => { void togglePaperFullscreen(); }}
                aria-label={fullscreenMode === "off" ? "View the letter fullscreen" : "Exit letter fullscreen"}
                title={fullscreenMode === "off" ? "Fullscreen letter" : "Exit fullscreen (Esc)"}
              >
                {fullscreenMode === "off" ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                <span>{fullscreenMode === "off" ? "Fullscreen" : "Exit fullscreen"}</span>
              </button>
              <div className="paper-tape" />
              <div className="paper-sparkle">✳</div>
              <div className={`shared-content-layout${isSideBySide ? " side-by-side" : isPhotoAbove ? " photo-above" : " no-photo"}`}>
                {isPhotoAbove && (
                  <header className="shared-letter-heading">
                    <span className="eyebrow">{occasion ? `${occasion.icon} ${occasion.name.toUpperCase()} · A LITTLE SOMETHING TO REMEMBER` : "A LITTLE SOMETHING TO REMEMBER"}</span>
                    <h2>{payload.note.title}</h2>
                  </header>
                )}
                {Boolean(payload.note.asciiArt) && (
                  <div className="shared-media-column">
                    <PhotoMemoryStack key={`${animationCycle}-${payload.createdAt}`} photos={sharedPhotos} mainPhotoIndex={sharedMainPhotoIndex}
                      asciiArt={payload.note.asciiArt} complete={complete} replayKey={animationCycle} presentation={appearance.picturePresentation} carousel={isPhotoAbove} />
                  </div>
                )}
                <div className="shared-message-column" ref={messageScrollRef} tabIndex={0} role="region" aria-label="Your letter, scroll to read the whole message">
                  {!isPhotoAbove && (
                    <>
                      <span className="eyebrow">{occasion ? `${occasion.icon} ${occasion.name.toUpperCase()} · A LITTLE SOMETHING TO REMEMBER` : "A LITTLE SOMETHING TO REMEMBER"}</span>
                      <h2>{payload.note.title}</h2>
                    </>
                  )}
                  <p className="typed-message">{payload.note.message.slice(0, shownCharacters)}{!complete && <span className="typing-cursor" aria-hidden="true">|</span>}</p>
                </div>
              </div>
              <div className="shared-paper-footer">sent with a little courage &amp; a lot of ♡</div>
            </div>
            <aside className="recipient-side-panel" aria-label="Message and soundtrack controls">
              <div className="recipient-side-heading">
                <div className="note-opened-badge"><Check size={16} /> UNLOCKED WITH LOVE</div>
                <h1>Just for you <span>♡</span></h1>
              </div>
              {musicDock}
              <div className="recipient-side-actions">
                <div className="typing-controls">
                  <span>{complete ? "The whole message is yours ♡" : "A little story is unfolding..."}</span>
                  <div>
                    {!complete && <button className="button secondary mini" onClick={() => setShownCharacters(payload.note.message.length)}>Show all</button>}
                    <button className="button secondary mini" onClick={() => { setShownCharacters(0); setAnimationCycle((cycle) => cycle + 1); }}><RefreshCcw size={14} /> Replay</button>
                  </div>
                </div>
                <p className="shared-expiration">This link expires {formatDate(payload.expiresAt)} (PHT). Saving this page or a screenshot is still possible.</p>
                <Link className="button primary make-your-own" href="/"><Send size={16} /> Write your own little note</Link>
                <div className="recipient-side-footer">Notelle* ♡ only shared with those who have the key.</div>
              </div>
            </aside>
          </section>
        )}
        {!payload && <footer className="recipient-footer">Notelle* ♡ only shared with those who have the key.</footer>}
      </div>
    </main>
  );
}
