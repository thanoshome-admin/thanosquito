"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import { BRAND_FILM_TRANSLATIONS } from "./film-translations";

export function BrandFilmSection() {
  const { lang } = useLanguage();
  const copy = BRAND_FILM_TRANSLATIONS[lang] ?? BRAND_FILM_TRANSLATIONS.en;
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const el = videoRef.current;
    if (!el) return;
    el.play().catch(() => {
      // If autoplay with audio is restricted by browser policy, controls remain visible for playback.
    });
  }, [isPlaying]);

  return (
    <section aria-labelledby="x9-film-title" className="x9-film" id="x9-film">
      <div className="container x9-film-inner">
        <header className="x9-film-head reveal">
          <p className="x9-film-eyebrow">{copy.eyebrow}</p>
          <h2 className="x9-film-title" id="x9-film-title">
            {copy.title}
          </h2>
          <p className="x9-film-desc">{copy.description}</p>
        </header>

        <div className="x9-film-stage reveal">
          {!isPlaying ? (
            <button
              aria-label={copy.playLabel}
              className="x9-film-poster-btn"
              type="button"
              onClick={() => setIsPlaying(true)}
            >
              <img
                alt="THANOSQUITO X9 Brand Film"
                className="x9-film-poster-img"
                decoding="async"
                loading="lazy"
                src="/images/x9-brand-film-poster.webp"
              />
              <span aria-hidden="true" className="x9-film-scrim" />
              <span aria-hidden="true" className="x9-film-play">
                <svg
                  className="x9-film-play-icon"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M6.5 4.5 20 12 6.5 19.5V4.5Z" />
                </svg>
              </span>
            </button>
          ) : (
            <video
              ref={videoRef}
              aria-label={copy.title}
              autoPlay
              className="x9-film-video"
              controls
              playsInline
              poster="/images/x9-brand-film-poster.webp"
              preload="auto"
              src="/videos/thanosquito-x9-brand-film.mp4"
            />
          )}
        </div>
      </div>
    </section>
  );
}
