'use client';

import { useState } from 'react';

const labels = {
  fr: 'Lire la vidéo. Elle sera chargée depuis YouTube.',
  en: 'Play video. It will load from YouTube.',
  de: 'Video abspielen. Es wird von YouTube geladen.',
  es: 'Reproducir vídeo. Se cargará desde YouTube.',
};

type Props = {
  videoId: string;
  title: string;
  lang: keyof typeof labels;
  poster?: string;
  start?: string;
};

export function VideoAuClic({ videoId, title, lang, poster, start }: Props) {
  const [playing, setPlaying] = useState(false);
  const label = labels[lang];

  return (
    <div className="video-wrapper video-au-clic">
      {playing ? (
        <iframe
          className="video-embed"
          ref={(frame) => { frame?.focus({ preventScroll: true }); }}
          title={title}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?${start ? 'start=' + start + '&' : ''}rel=0&modestbranding=1&playsinline=1&autoplay=1`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`${label} ${title}`}>
          {poster && <img src={poster} alt="" loading="lazy" />}
          <svg aria-hidden="true" viewBox="0 0 48 48" width="48" height="48">
            <circle cx="24" cy="24" r="23" fill="currentColor" />
            <path d="M18 13v22l18-11z" fill="#050816" />
          </svg>
          <span>{label}</span>
        </button>
      )}
    </div>
  );
}
