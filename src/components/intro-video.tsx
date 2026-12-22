"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { IntroVideo as IntroVideoData } from "@/data/site";

/**
 * Shows a still and a play button. YouTube loads only when the visitor
 * presses play, then its own controls take over.
 */
export function IntroVideo({ video }: { video: IntroVideoData }) {
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);

  // The button disappears on play, so hand keyboard focus to the player.
  useEffect(() => {
    if (playing) player.current?.focus();
  }, [playing]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-blush text-ink">
      {playing ? (
        <iframe
          ref={player}
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&controls=1&playsinline=1&rel=0`}
          title={video.title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          aria-label={`Play video: ${video.title}`}
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex size-full items-end justify-start rounded-2xl p-5 sm:p-7 -outline-offset-8 focus-visible:-outline-offset-8"
        >
          {video.poster && (
            <Image
              src={video.poster}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 560px, 90vw"
              className="object-cover"
            />
          )}
          <span className="relative flex size-16 items-center justify-center rounded-full bg-pink text-white ring-4 ring-white transition-transform group-hover:scale-110 group-focus-visible:ring-8 sm:size-18">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              className="ml-1 size-8"
            >
              <path d="M7 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
