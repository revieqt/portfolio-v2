import Link from "next/link";
import {
  CalendarDays,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

import CredentialImage from "@/src/components/credentials/CredentialImage";
import type { CredentialProps } from "@/src/types/credential";
import { formatShortDate } from "@/src/utils/date";
import { getCredentialTypeLabel } from "@/src/utils/credentials";

export default function CredentialCard({ credential }: CredentialProps) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
      <div className="flex items-start gap-4">
        <CredentialImage credential={credential} />

        <div className="min-w-0 flex-1">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {getCredentialTypeLabel(credential.type)}
          </span>

          <h3 className="mt-1 line-clamp-2 font-semibold leading-snug">
            {credential.title}
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {credential.issuer}
          </p>
        </div>
      </div>

      {credential.description && (
        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {credential.description}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5" />
          {formatShortDate(credential.issueDate)}
        </span>

        {credential.expirationDate && (
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" />
            Expires{" "}
            {formatShortDate(credential.expirationDate)}
          </span>
        )}
      </div>

      {credential.skills && credential.skills.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {credential.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
            >
              {skill}
            </span>
          ))}

          {credential.skills.length > 4 && (
            <span className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
              +{credential.skills.length - 4}
            </span>
          )}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between border-t border-border pt-4 mt-5">
        <span className="text-xs text-muted-foreground">
          ID: {credential.credentialId}
        </span>

        <a
          href={credential.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${credential.title}`}
          className="relative z-10 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:opacity-70"
        >
          View
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <Link
        href={`/credentials/${credential.id}`}
        aria-label={`View details for ${credential.title}`}
        className="absolute inset-0 z-0 rounded-2xl"
      />
    </article>
  );
}
