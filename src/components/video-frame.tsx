import type { Video } from "@/data/site";
import { ButtonLink } from "./button-link";

export function VideoFrame({
  video,
  title,
  note,
  className = "",
}: {
  video: Video | null;
  title: string;
  /** Shown in the placeholder until a video is supplied. */
  note: string;
  className?: string;
}) {
  const frame = `w-full overflow-hidden rounded-3xl ${className}`;

  if (!video) {
    return (
      <div
        className={`flex flex-col justify-between gap-8 bg-pink p-7 text-white sm:p-9 ${frame}`}
      >
        <svg viewBox="0 0 96 96" aria-hidden="true" className="w-20 sm:w-24">
          <circle
            cx="48"
            cy="48"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeDasharray="10 8"
          />
          <path d="M39 30v36l29-18z" fill="currentColor" />
        </svg>
        <div>
          <p className="font-display text-3xl leading-tight font-semibold tracking-tight">
            {title}
          </p>
          <p className="mt-2">{note}</p>
        </div>
      </div>
    );
  }

  if (video.kind === "link") {
    return (
      <ButtonLink href={video.src} variant="pink-on-light">
        Watch the demonstration
      </ButtonLink>
    );
  }

  return video.kind === "file" ? (
    <video
      controls
      playsInline
      preload="metadata"
      poster={video.poster}
      aria-label={title}
      className={`bg-ink object-cover ${frame}`}
    >
      <source src={video.src} />
      {video.captions && (
        <track
          kind="captions"
          src={video.captions}
          srcLang="en"
          label="English"
          default
        />
      )}
    </video>
  ) : (
    <iframe
      src={video.src}
      title={title}
      loading="lazy"
      allow="encrypted-media; fullscreen; picture-in-picture"
      allowFullScreen
      className={`bg-ink ${frame}`}
    />
  );
}
