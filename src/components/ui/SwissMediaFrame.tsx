"use client";

import { useEffect, useRef, useState } from "react";

export type MediaAspectRatio = "3/4" | "4/3" | "4/5" | "9/16" | "16/9";

const ASPECT_CLASS_MAP: Record<MediaAspectRatio, string> = {
  "3/4": "aspect-[3/4]",
  "4/3": "aspect-[4/3]",
  "4/5": "aspect-[4/5]",
  "9/16": "aspect-[9/16]",
  "16/9": "aspect-[16/9]",
};

interface SwissMediaFrameProps {
  src: string;
  alt: string;
  aspectRatio: MediaAspectRatio;
  indexLabel: string;
  placeholderTitle?: string;
  priority?: boolean;
  className?: string;
  videoPreviewSrc?: string;
  showCornerTags?: boolean;
}

export function SwissMediaFrame({
  src,
  alt,
  aspectRatio,
  indexLabel,
  placeholderTitle,
  priority = false,
  className = "",
  videoPreviewSrc,
  showCornerTags = true,
}: SwissMediaFrameProps) {
  const [imgState, setImgState] = useState<{
    src: string;
    loaded: boolean;
    error: boolean;
  }>({ src, loaded: false, error: false });
  const [isHovering, setIsHovering] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const isLoaded = imgState.src === src && imgState.loaded;
  const hasError = imgState.src === src && imgState.error;

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete) return;
    const id = window.requestAnimationFrame(() => {
      if (img.naturalWidth === 0) {
        setImgState({ src, loaded: false, error: true });
      } else {
        setImgState({ src, loaded: true, error: false });
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, [src]);

  useEffect(() => {
    if (!videoPreviewSrc || !videoRef.current) return;
    if (isHovering) {
      videoRef.current.play().catch(() => {
        /* autoplay fallback silently ignored */
      });
    } else {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [isHovering, videoPreviewSrc]);

  const expectedPath = src.startsWith("/") ? `public${src}` : src;
  const aspectLabel = `[${aspectRatio.replace("/", ":")}]`;
  const ratioClass = ASPECT_CLASS_MAP[aspectRatio];

  return (
    <div
      className={`group relative w-full overflow-hidden border border-[#D4D2CA] bg-[#ECEAE3] rounded-[1px] ${ratioClass} ${className}`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Blueprint placeholder visible until real image loads or if missing */}
      {(!isLoaded || hasError) && (
        <div
          aria-hidden={!hasError}
          className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5 swiss-blueprint-grid text-[#111111]"
        >
          {/* Top blueprint bar */}
          <div className="flex items-start justify-between gap-2 border-b border-[#D4D2CA] pb-2.5">
            <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.12em] uppercase text-[#111111]">
              {indexLabel}
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.08em] text-[#1B3B8C] tabular-nums">
              {aspectLabel}
            </span>
          </div>

          {/* Center geometric specimen & label */}
          <div className="relative my-auto flex flex-col items-center justify-center py-4 text-center">
            <div className="pointer-events-none relative mb-4 flex h-12 w-12 items-center justify-center border border-[#111111]/25 bg-[#F6F5F0]/80">
              <span className="absolute h-px w-full bg-[#111111]/20" />
              <span className="absolute h-full w-px bg-[#111111]/20" />
              <span className="h-2 w-2 bg-[#1B3B8C]" />
            </div>
            <p className="max-w-[24ch] text-xs sm:text-sm font-medium tracking-[-0.01em] leading-snug text-[#111111]">
              {placeholderTitle || alt}
            </p>
            <p className="mt-1.5 font-mono text-[10px] tracking-[0.08em] uppercase text-[#575652]">
              ASSET SLOT READY
            </p>
          </div>

          {/* Bottom expected file path */}
          <div className="border-t border-[#D4D2CA] pt-2.5 flex items-center justify-between gap-2">
            <span className="truncate font-mono text-[10px] text-[#575652]">
              {expectedPath}
            </span>
            <span className="shrink-0 font-mono text-[10px] text-[#575652]" aria-hidden="true">
              +
            </span>
          </div>
        </div>
      )}

      {/* Real image */}
      {!hasError && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding={priority ? "sync" : "async"}
          onLoad={() => setImgState({ src, loaded: true, error: false })}
          onError={() => setImgState({ src, loaded: false, error: true })}
          className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Optional lightweight muted video preview on hover */}
      {videoPreviewSrc && !hasError && isLoaded && (
        <video
          ref={videoRef}
          src={videoPreviewSrc}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            isHovering ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Corner index tags when real image is loaded */}
      {showCornerTags && isLoaded && !hasError && (
        <>
          <div className="pointer-events-none absolute left-3 top-3 border border-[#111111]/15 bg-[#F6F5F0]/90 px-2 py-1 font-mono text-[10px] font-medium tracking-[0.1em] uppercase text-[#111111] backdrop-blur-sm">
            {indexLabel}
          </div>
          <div className="pointer-events-none absolute bottom-3 right-3 border border-[#111111]/15 bg-[#F6F5F0]/90 px-2 py-1 font-mono text-[10px] tracking-[0.08em] text-[#575652] backdrop-blur-sm tabular-nums">
            {aspectLabel}
          </div>
        </>
      )}
    </div>
  );
}
