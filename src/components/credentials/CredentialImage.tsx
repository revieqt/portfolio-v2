import { useState } from "react";
import { Award } from "lucide-react";

import type { CredentialImageProps } from "@/src/types/credential";

export default function CredentialImage({
  credential,
  featured = false,
}: CredentialImageProps) {
  const [imageError, setImageError] = useState(false);
  const image = credential.media?.[0];

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-muted ${
        featured ? "h-20 w-20" : "h-16 w-16"
      }`}
    >
      {image && !imageError ? (
        <img
          src={image}
          alt={`${credential.title} badge`}
          className="h-full w-full object-contain p-2"
          onError={() => setImageError(true)}
        />
      ) : (
        <Award className="h-8 w-8 text-muted-foreground" />
      )}
    </div>
  );
}
