import type { Video } from "@/data/site";
import { ButtonLink } from "./button-link";

export function VideoFrame({
  video,
  title,
  className = "",
}: {
  video: Video;
  title: string;
  className?: string;
}) {
  const frame = `w-full overflow-hidden rounded-3xl ${className}`;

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
