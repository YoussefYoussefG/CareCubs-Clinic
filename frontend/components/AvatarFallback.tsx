"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FaUserCircle } from "react-icons/fa";

interface AvatarFallbackProps {
  src: string | null | undefined;
  alt: string;
  name?: string | null;
  className?: string;
  width?: number;
  height?: number;
  iconSize?: string;
  sizes?: string;
}

const INVALID_SOURCES = new Set([
  "",
  "/default.jpg",
  "None",
  "null",
  "undefined",
  "https://i.imgur.com/9g7aq8u.png",
]);

const ALLOWED_EXACT_HOSTS = new Set([
  "i.imgur.com",
  "drive.google.com",
  "images.pexels.com",
  "images.unsplash.com",
]);

export function isRenderableImageSrc(src: string | null | undefined): src is string {
  if (!src) return false;
  const trimmed = src.trim();
  if (INVALID_SOURCES.has(trimmed)) return false;
  if (trimmed.startsWith("/")) return true;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return false;
    return (
      ALLOWED_EXACT_HOSTS.has(parsed.hostname) ||
      parsed.hostname.endsWith(".supabase.co")
    );
  } catch {
    return false;
  }
}

export const AvatarFallback: React.FC<AvatarFallbackProps> = ({
  src,
  alt,
  name,
  className = "w-10 h-10 rounded-full object-cover object-top",
  width = 96,
  height = 96,
  iconSize = "text-2xl",
  sizes,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const validSrc = !hasError && isRenderableImageSrc(src) ? src.trim() : null;

  if (validSrc) {
    return (
      <Image
        className={className}
        src={validSrc}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        onError={() => setHasError(true)}
      />
    );
  }

  const getInitials = (nameStr: string) => {
    const cleaned = nameStr.replace(/^Dr\.?\s*/i, "").trim();
    if (!cleaned) return null;
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return null;
    if (parts.length === 1) return parts[0].substring(0, 1).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const initials = name ? getInitials(name) : null;

  return (
    <div
      className={`${className.replace(/\bobject-(cover|contain|top|center|left-top)\b/g, "")} flex items-center justify-center bg-gradient-to-br from-teal-500 to-emerald-500 text-white font-semibold select-none`}
      title={name || alt}
      aria-label={alt}
    >
      {initials ? (
        <span className="leading-none">{initials}</span>
      ) : (
        <FaUserCircle className={iconSize} />
      )}
    </div>
  );
};

export default AvatarFallback;
