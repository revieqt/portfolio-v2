"use client";

import { useMemo, useState } from "react";
import {
  Award,
  BadgeCheck,
  ChevronRight,
  FileBadge,
} from "lucide-react";

import CredentialCard from "@/src/components/credentials/CredentialCard";
import FeaturedCredentialCard from "@/src/components/credentials/FeaturedCredentialCard";
import {
  credentials,
  credentialTypes,
} from "@/src/constants/credentials";
import type { CredentialType } from "@/src/types/credential";
import { getCredentialCount } from "@/src/utils/credentials";

export default function CredentialsSection() {
  const [activeTab, setActiveTab] = useState<CredentialType | "all">("all");

  const featuredCredentials = useMemo(
    () => credentials.filter((item) => item.featured === true),
    []
  );

  const filteredCredentials = useMemo(() => {
    if (activeTab === "all") return credentials;

    return credentials.filter((item) => item.type === activeTab);
  }, [activeTab]);

  return (
    <section id="credentials" className="w-full py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-2 text-sm font-medium">
            <BadgeCheck className="h-4 w-4 text-primary" />
            Professional Achievements
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            My Credentials
          </h2>

          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            A collection of my certifications, badges, professional
            qualifications, and achievements that reflect my continuous
            learning and growth.
          </p>
        </div>

        {featuredCredentials.length > 0 && (
          <div className="mb-20">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary">
                  <Award className="h-4 w-4" />
                  Highlights
                </div>

                <h3 className="text-2xl font-bold sm:text-3xl">
                  Featured Credentials
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  Selected achievements and qualifications.
                </p>
              </div>

              <span className="text-sm text-muted-foreground">
                {featuredCredentials.length} featured
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredCredentials.map((credential) => (
                <FeaturedCredentialCard
                  key={credential.id}
                  credential={credential}
                />
              ))}
            </div>
          </div>
        )}

        <div>
          <div className="mb-7">
            <h3 className="text-2xl font-bold sm:text-3xl">
              Explore Credentials
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Browse through my professional development and achievements.
            </p>
          </div>

          <div className="mb-8 flex gap-2 overflow-x-auto border-b border-border pb-3 scrollbar-hide">
            <button
              onClick={() => setActiveTab("all")}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === "all"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground"
              }`}
            >
              All
              <span className="ml-2 opacity-70">{credentials.length}</span>
            </button>

            {credentialTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setActiveTab(type.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === type.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                }`}
              >
                {type.label}
                <span className="ml-2 opacity-70">
                  {getCredentialCount(type.id)}
                </span>
              </button>
            ))}
          </div>

          {filteredCredentials.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCredentials.map((credential) => (
                <CredentialCard
                  key={credential.id}
                  credential={credential}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border px-6 py-16 text-center">
              <FileBadge className="mb-4 h-10 w-10 text-muted-foreground" />

              <h4 className="font-semibold">No credentials found</h4>

              <p className="mt-2 text-sm text-muted-foreground">
                There are currently no credentials in this category.
              </p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
            <p className="text-sm text-muted-foreground">
              Showing {filteredCredentials.length} of {credentials.length}{" "}
              credentials
            </p>

            {activeTab !== "all" && (
              <button
                onClick={() => setActiveTab("all")}
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:opacity-70"
              >
                View all credentials
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
