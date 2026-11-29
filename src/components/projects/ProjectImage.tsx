import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";

import type { ProjectImageProps } from "@/src/types/project";

export default function ProjectImage({
  src,
  alt,
  className = "h-full w-full object-cover",
  fallbackText = "Preview unavailable",
  fallbackTextClassName = "text-sm",
}: ProjectImageProps) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-muted text-muted-foreground">
        <ImageIcon className="h-10 w-10" />
        <span className={fallbackTextClassName}>{fallbackText}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setImageError(true)}
    />
  );
}
