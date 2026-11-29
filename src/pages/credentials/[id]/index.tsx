import Head from "next/head";
import Link from "next/link";
import type {
  GetStaticPaths,
  GetStaticProps,
  InferGetStaticPropsType,
} from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";

import {
  credentials,
} from "@/src/constants/credentials";
import type { Credential } from "@/src/types/credential";
import { formatLongDate } from "@/src/utils/date";
import { getCredentialTypeLabel } from "@/src/utils/credentials";

export const getStaticPaths = (() => ({
  paths: credentials.map((credential) => ({
    params: { id: credential.id },
  })),
  fallback: false,
})) satisfies GetStaticPaths;

export const getStaticProps = (async ({ params }) => {
  const id = params?.id;

  if (typeof id !== "string") {
    return { notFound: true };
  }

  const credential = credentials.find((item) => item.id === id);

  if (!credential) {
    return { notFound: true };
  }

  return { props: { credential } };
}) satisfies GetStaticProps<{ credential: Credential }>;

export default function CredentialDetailsPage({
  credential,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const typeLabel = getCredentialTypeLabel(credential.type);
  const image = credential.media?.[0];

  return (
    <>
      <Head>
        <title>{credential.title} | Credentials</title>
        <meta name="description" content={credential.description} />
      </Head>

      <main className="w-full flex-1 py-12 sm:py-20">
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
          <Link
            href="/credentials"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All credentials
          </Link>

          <article className="overflow-hidden rounded-3xl border border-border bg-card">
            <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[minmax(0,1fr)_2fr]">
              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-border bg-muted md:sticky md:top-8 md:max-h-80">
                {image ? (
                  <img
                    src={image}
                    alt={`${credential.title} badge`}
                    className="h-full w-full object-contain p-8"
                  />
                ) : (
                  <Award className="h-20 w-20 text-muted-foreground" />
                )}
              </div>

              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    {typeLabel}
                  </span>
                  {credential.featured && (
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      Featured
                    </span>
                  )}
                </div>

                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {credential.title}
                </h1>
                <p className="mt-3 text-lg text-muted-foreground">
                  Issued by {credential.issuer}
                </p>

                {credential.description && (
                  <p className="mt-6 leading-relaxed text-muted-foreground">
                    {credential.description}
                  </p>
                )}

                <dl className="mt-8 grid gap-5 border-t border-border pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CalendarDays className="h-4 w-4" />
                      Issue date
                    </dt>
                    <dd className="mt-1 font-medium">
                      {formatLongDate(credential.issueDate)}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ShieldCheck className="h-4 w-4" />
                      Expiration
                    </dt>
                    <dd className="mt-1 font-medium">
                      {credential.expirationDate
                        ? formatLongDate(credential.expirationDate)
                        : "Does not expire"}
                    </dd>
                  </div>

                  <div className="sm:col-span-2">
                    <dt className="text-sm text-muted-foreground">
                      Credential ID
                    </dt>
                    <dd className="mt-1 break-all font-medium">
                      {credential.credentialId}
                    </dd>
                  </div>
                </dl>

                {credential.skills && credential.skills.length > 0 && (
                  <div className="mt-8 border-t border-border pt-6">
                    <h2 className="font-semibold">Skills</h2>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {credential.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full bg-muted px-3 py-1.5 text-sm text-muted-foreground"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <a
                  href={credential.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-80"
                >
                  Verify credential
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}