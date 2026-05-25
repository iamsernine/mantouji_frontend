"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { images } from "@/lib/images";

type ProductImageProps = {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

function ImageFallback({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0 flex items-center justify-center bg-gradient-to-br from-sand via-cream to-sage-light",
        className
      )}
      aria-hidden
    >
      <ImageIcon className="h-8 w-8 text-muted/30" />
    </div>
  );
}

export function ProductImage({
  src,
  alt,
  fill = true,
  width,
  height,
  className,
  sizes = "100vw",
  priority = false,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (!fill && width && height) {
      return (
        <div
          className={cn(
            "flex items-center justify-center bg-gradient-to-br from-sand via-cream to-sage-light",
            className
          )}
          style={{ width, height }}
          role="img"
          aria-label={alt}
        >
          <ImageIcon className="h-8 w-8 text-muted/30" />
        </div>
      );
    }
    return <ImageFallback />;
  }

  if (!fill && width && height) {
    return (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={cn("object-cover", className)}
        onError={() => setFailed(true)}
        priority={priority}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={cn("object-cover", className)}
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
    />
  );
}
