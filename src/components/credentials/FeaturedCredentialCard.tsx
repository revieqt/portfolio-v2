import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";

import CredentialImage from "@/src/components/credentials/CredentialImage";
import type { CredentialProps } from "@/src/types/credential";
import { formatShortDate } from "@/src/utils/date";
import { getCredentialTypeLabel } from "@/src/utils/credentials";

export default function FeaturedCredentialCard({
  credential,
}: CredentialProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
      <div className="flex items-start justify-between gap-4">
        <CredentialImage credential={credential} featured />

        <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          Featured
        </span>
      </div>

      <div className="mt-5 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {getCredentialTypeLabel(credential.type)}
        </p>

        <h3 className="mt-2 text-lg font-bold leading-snug">
          {credential.title}
        </h3>

        <p className="mt-2 text-sm text-muted-foreground">
          {credential.issuer}
        </p>

        {credential.description && (
          <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {credential.description}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarDays className="h-4 w-4" />
          {formatShortDate(credential.issueDate)}
        </span>

        <a
          href={credential.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:opacity-70"
        >
          View credential
          <ArrowUpRight className="h-4 w-4" />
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
