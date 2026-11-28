"use client";

import {
  Code2,
  ExternalLink,
  GitFork,
  RefreshCw,
  Star,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { Badge, Button } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { EmptyState, ErrorState, LoadingSkeleton } from "@/components/ui/States";
import { PROFILE } from "@/config/portfolio";
import type { GitHubActivityPayload } from "@/lib/github/client";

export function DeveloperActivityDashboard() {
  const [data, setData] = useState<GitHubActivityPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchGitHub = useCallback(async (): Promise<GitHubActivityPayload> => {
    try {
      const response = await fetch("/api/github");
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return (await response.json()) as GitHubActivityPayload;
    } catch {
      return {
        status: "unavailable",
        username: PROFILE.githubUsername,
        profileUrl: `https://github.com/${PROFILE.githubUsername}`,
        fetchedAt: new Date().toISOString(),
        methodology:
          "Language shares represent the percentage of non-fork public repositories whose primary GitHub-detected language matches each language.",
        errorMessage:
          "Could not load live GitHub repository data. Direct GitHub and LeetCode links remain available.",
        repos: [],
        languageDistribution: [],
      };
    }
  }, []);

  const loadGitHub = useCallback(async () => {
    setLoading(true);
    const payload = await fetchGitHub();
    setData(payload);
    setLoading(false);
  }, [fetchGitHub]);

  useEffect(() => {
    let active = true;
    fetchGitHub().then((payload) => {
      if (active) {
        setData(payload);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [fetchGitHub]);

  return (
    <Section
      id="activity"
      labelledBy="activity-heading"
      className="border-t border-[var(--border)]"
    >
      <Container>
        <SectionHeading
          eyebrow="09 / DEVELOPER ACTIVITY"
          title="Inside my developer journey."
          headingId="activity-heading"
          description="Live public GitHub data is clearly separated from static resume-documented achievements. When API access is unavailable or rate-limited, no synthetic metrics are fabricated."
          action={
            <Button variant="outline" size="sm" onClick={() => void loadGitHub()} disabled={loading}>
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>Refresh GitHub</span>
            </Button>
          }
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* LeetCode Verified Static Panel */}
          <div className="lg:col-span-4 space-y-4">
            <article className="surface-elevated rounded-xl p-6">
              <div className="flex items-center justify-between gap-2">
                <Badge tone="crimson">Resume-Documented</Badge>
                <Code2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              </div>

              <h3 className="mt-4 font-display text-3xl font-bold text-[var(--foreground)]">
                600+ Problems
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--accent)]">
                LeetCode • @{PROFILE.leetcodeUsername}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[var(--muted-foreground)]">
                Verified resume milestone documenting over 600 solved algorithmic problems. Live
                contest ratings, difficulty breakdowns, and streaks are intentionally not scraped
                from undocumented endpoints.
              </p>

              <div className="mt-5">
                <a
                  href={`https://leetcode.com/u/${PROFILE.leetcodeUsername}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--accent)]"
                >
                  <span>Open LeetCode Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* GitHub Profile Summary Card */}
            <article className="surface-card rounded-xl p-6">
              <div className="flex items-center justify-between gap-2">
                <Badge tone={data?.status === "live" ? "crimson" : "neutral"}>
                  {data?.status === "live" ? "Live GitHub API" : "Profile Reference"}
                </Badge>
                <GitHubIcon className="h-4 w-4 text-[var(--foreground)]" />
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-[var(--foreground)]">
                @{PROFILE.githubUsername}
              </h3>

              {data?.status === "live" && data.profile ? (
                <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-3 text-center">
                  <div>
                    <p className="font-display text-lg font-bold text-[var(--foreground)]">
                      {data.profile.publicRepos}
                    </p>
                    <p className="font-mono-tech text-[10px] text-[var(--muted-foreground)]">
                      Repos
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-[var(--foreground)]">
                      {data.profile.followers}
                    </p>
                    <p className="font-mono-tech text-[10px] text-[var(--muted-foreground)]">
                      Followers
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-[var(--foreground)]">
                      {data.profile.following}
                    </p>
                    <p className="font-mono-tech text-[10px] text-[var(--muted-foreground)]">
                      Following
                    </p>
                  </div>
                </div>
              ) : (
                <p className="mt-2 text-xs text-[var(--muted-foreground)]">
                  Public GitHub profile for repositories, source code, and version history.
                </p>
              )}

              <div className="mt-4">
                <a
                  href={`https://github.com/${PROFILE.githubUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--accent)]"
                >
                  <span>Visit GitHub Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>

          {/* Right Column: Live Repositories & Language Share */}
          <div className="lg:col-span-8 space-y-5">
            {loading ? (
              <div className="surface-card rounded-xl p-6 space-y-4">
                <LoadingSkeleton className="h-6 w-48" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <LoadingSkeleton className="h-28 w-full" />
                  <LoadingSkeleton className="h-28 w-full" />
                  <LoadingSkeleton className="h-28 w-full" />
                  <LoadingSkeleton className="h-28 w-full" />
                </div>
              </div>
            ) : data?.status !== "live" ? (
              <ErrorState
                title="Live GitHub metrics currently unavailable"
                description={
                  data?.errorMessage ??
                  "GitHub API did not return live repository data right now. You can visit the GitHub profile directly."
                }
                action={
                  <a
                    href={`https://github.com/${PROFILE.githubUsername}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[var(--primary)] px-3.5 py-2 text-xs font-medium text-[var(--primary-foreground)] hover:bg-[var(--hover)]"
                  >
                    <span>Open github.com/{PROFILE.githubUsername}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                }
              />
            ) : (
              <>
                {/* Language Distribution */}
                <div className="surface-card rounded-xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[var(--foreground)]">
                      Public Repository Language Distribution
                    </h3>
                    <span className="font-mono-tech text-[11px] text-[var(--muted-foreground)]">
                      Updated {new Date(data.fetchedAt).toLocaleDateString()}
                    </span>
                  </div>

                  {data.languageDistribution.length > 0 ? (
                    <div className="mt-4 space-y-3">
                      <div className="flex h-3 w-full overflow-hidden rounded-full bg-[var(--muted)]">
                        {data.languageDistribution.map((item, idx) => (
                          <div
                            key={item.language}
                            style={{
                              width: `${Math.max(item.percentage, 4)}%`,
                              opacity: 1 - idx * 0.14,
                            }}
                            className="h-full bg-[var(--primary)] first:rounded-l-full last:rounded-r-full"
                            title={`${item.language}: ${item.repoCount} repos (${item.percentage}%)`}
                          />
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {data.languageDistribution.map((item) => (
                          <div
                            key={item.language}
                            className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--foreground)]"
                          >
                            <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
                            <span>{item.language}</span>
                            <span className="text-[var(--muted-foreground)]">
                              ({item.repoCount} • {item.percentage}%)
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 text-xs text-[var(--muted-foreground)]">
                      No primary language metadata detected across public non-fork repositories.
                    </p>
                  )}

                  <p className="mt-4 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--muted-foreground)]">
                    Methodology: {data.methodology}
                  </p>
                </div>

                {/* Repositories List */}
                {data.repos.length === 0 ? (
                  <EmptyState
                    title="No public non-fork repositories found"
                    description="Public repositories owned by Dhanush-hub-alt will appear here once published."
                  />
                ) : (
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {data.repos.map((repo) => (
                      <a
                        key={repo.id}
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="surface-card group flex flex-col justify-between rounded-xl p-4 transition-colors hover:border-[var(--primary)]"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-display text-base font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)]">
                              {repo.name}
                            </h4>
                            <ExternalLink
                              className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-1.5 line-clamp-2 text-xs text-[var(--muted-foreground)]">
                            {repo.description || "Public repository on GitHub."}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between font-mono-tech text-[11px] text-[var(--muted-foreground)]">
                          <span>{repo.language ?? "Repository"}</span>
                          <span className="inline-flex items-center gap-3">
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3 w-3" aria-hidden="true" />
                              {repo.stargazersCount}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="h-3 w-3" aria-hidden="true" />
                              {repo.forksCount}
                            </span>
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
