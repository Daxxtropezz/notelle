/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { picturePlayback, type PicturePresentation } from "@/lib/picturePresentation";

type Props = {
  photos: string[];
  mainPhotoIndex: number;
  asciiArt: string;
  complete: boolean;
  /** Change this to restart both the ASCII reveal and photo sequence. */
  replayKey: number;
  presentation?: PicturePresentation;
  /** Use a centered focus carousel for the large photo-above-message layout. */
  carousel?: boolean;
};

const SLIDE_INTERVAL_MS = 3500;
const TYPING_SLIDE_INTERVAL_MS = 2300;

/** Supports legacy ASCII reveal or a slideshow during the typing animation. */
export default function PhotoMemoryStack({ photos, mainPhotoIndex, asciiArt, complete, replayKey, presentation, carousel = false }: Props) {
  const [active, setActive] = useState(mainPhotoIndex);
  const [paused, setPaused] = useState(false);

  const playback = picturePlayback(presentation, complete, photos.length);
  // Replay remounts this component, restoring the selected photo and pause state.
  // Both presentation modes loop indefinitely once photos are visible, until manually paused.
  useEffect(() => {
    if (!playback.advanceAutomatically || paused) return;
    const interval = presentation === "slideshow-while-typing" ? TYPING_SLIDE_INTERVAL_MS : SLIDE_INTERVAL_MS;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % photos.length), interval);
    return () => window.clearInterval(timer);
  }, [playback.advanceAutomatically, paused, photos.length, replayKey, presentation]);

  return (
    <div className={`ascii-art-frame memory-stack-frame${playback.showPhotos ? " photo-revealed" : ""}`}>
      <div className="ascii-top">
        <span>{playback.showPhotos ? "a stack of sweet memories" : "your little picture, in letters"}</span>
        <span>{playback.showPhotos ? `♡ MEMORY ${active + 1} / ${photos.length}` : "♡ ASCII MEMORY"}</span>
      </div>
      <div className={`ascii-visual-frame${photos.length > 1 ? " has-photo-stack" : ""}${carousel ? " has-carousel" : ""}`}>
        <pre role="img" aria-label="Main picture represented as ASCII characters" aria-hidden={playback.showPhotos}>{asciiArt}</pre>
        {photos.length > 0 && (
          <div className={`memory-stack${carousel ? " is-carousel" : ""} ${playback.showPhotos ? "is-revealed" : ""}`} aria-label={carousel ? "Looping photo carousel with a sharp centered picture and blurred neighboring pictures" : "Looping photo memory slideshow"}>
            {photos.map((src, index) => {
              const distance = (index - active + photos.length) % photos.length;
              const layer = Math.min(distance, 3);
              // The focus carousel has only three visible slots: previous, focused, next.
              // We keep all images mounted so automatic and manual changes animate smoothly.
              const carouselPosition = distance === 0 ? "center" :
                distance === 1 ? "next" :
                distance === photos.length - 1 ? "previous" : "hidden";
              return (
                <div key={`${index}-${src.slice(0, 36)}`}
                  className={`memory-stack-photo${distance === 0 ? " is-front" : ""}${carousel ? ` carousel-${carouselPosition}` : ""}`}
                  aria-hidden={!playback.showPhotos || distance !== 0}
                  style={carousel ? undefined : {
                    zIndex: photos.length - distance,
                    opacity: playback.showPhotos ? (distance < 4 ? 1 : 0) : 0,
                    transform: `translate(${layer * 7}px, ${layer * -6}px) rotate(${distance === 0 ? -1.5 : layer * 2.5}deg) scale(${1 - layer * 0.038})`,
                  }}>
                  {/* Fill unused side space with the same photo softly blurred, while
                      keeping the original portrait/landscape image fully visible. */}
                  <img className="memory-stack-photo-backdrop" src={src} alt="" aria-hidden="true" decoding="async" />
                  <img className="memory-stack-photo-focus" src={src}
                    alt={`Memory ${index + 1} of ${photos.length}${index === mainPhotoIndex ? ", selected main picture" : ""}`} decoding="async" />
                </div>
              );
            })}
          </div>
        )}
      </div>
      {playback.showControls && (
        <div className="memory-stack-controls" role="group" aria-label="Photo slideshow controls">
          <button type="button" aria-label="Previous memory" onClick={() => setActive((index) => (index - 1 + photos.length) % photos.length)}><ChevronLeft size={16}/></button>
          <span aria-live="off">{active + 1} of {photos.length}</span>
          <button type="button" aria-label={paused ? "Resume slideshow" : "Pause slideshow"} onClick={() => setPaused((value) => !value)}>{paused ? <Play size={15}/> : <Pause size={15}/>}</button>
          <button type="button" aria-label="Next memory" onClick={() => setActive((index) => (index + 1) % photos.length)}><ChevronRight size={16}/></button>
        </div>
      )}
    </div>
  );
}
