import { PROFILE } from "@/config/portfolio";

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  updatedAt: string;
}

export interface LanguageShare {
  language: string;
  repoCount: number;
  percentage: number;
}

export interface GitHubActivityPayload {
  status: "live" | "rate-limited" | "unavailable";
  username: string;
  profileUrl: string;
  fetchedAt: string;
  methodology: string;
  errorMessage?: string;
  profile?: {
    name: string | null;
    avatarUrl: string;
    bio: string | null;
    publicRepos: number;
    followers: number;
    following: number;
  };
  repos: GitHubRepoSummary[];
  languageDistribution: LanguageShare[];
}

interface RawGitHubUser {
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
}

const METHODOLOGY_NOTE =
  "Language shares represent the percentage of non-fork public repositories whose primary GitHub-detected language matches each language (not lines-of-code bytes).";

export async function fetchGitHubActivity(): Promise<GitHubActivityPayload> {
  const username = PROFILE.githubUsername;
  const profileUrl = `https://github.com/${username}`;
  const fetchedAt = new Date().toISOString();

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "dhanush-portfolio-2",
  };
  if (process.env.GITHUB_TOKEN?.trim()) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30&type=owner`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (userRes.status === 403 || reposRes.status === 403) {
      return {
        status: "rate-limited",
        username,
        profileUrl,
        fetchedAt,
        methodology: METHODOLOGY_NOTE,
        errorMessage:
          "GitHub API public rate limit reached. Live repository metrics are temporarily unavailable; direct GitHub profile link remains active.",
        repos: [],
        languageDistribution: [],
      };
    }

    if (!userRes.ok || !reposRes.ok) {
      return {
        status: "unavailable",
        username,
        profileUrl,
        fetchedAt,
        methodology: METHODOLOGY_NOTE,
        errorMessage: `GitHub API returned status ${userRes.status}/${reposRes.status}.`,
        repos: [],
        languageDistribution: [],
      };
    }

    const userData = (await userRes.json()) as RawGitHubUser;
    const rawRepos = (await reposRes.json()) as RawGitHubRepo[];

    const ownRepos = rawRepos.filter((repo) => !repo.fork);
    const languageCounts = new Map<string, number>();

    for (const repo of ownRepos) {
      if (repo.language) {
        languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
      }
    }

    const totalWithLanguage = Array.from(languageCounts.values()).reduce(
      (sum, count) => sum + count,
      0
    );

    const languageDistribution: LanguageShare[] = Array.from(languageCounts.entries())
      .map(([language, repoCount]) => ({
        language,
        repoCount,
        percentage:
          totalWithLanguage > 0 ? Math.round((repoCount / totalWithLanguage) * 100) : 0,
      }))
      .sort((a, b) => b.repoCount - a.repoCount)
      .slice(0, 6);

    const repos: GitHubRepoSummary[] = ownRepos.slice(0, 6).map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      htmlUrl: repo.html_url,
      language: repo.language,
      stargazersCount: repo.stargazers_count,
      forksCount: repo.forks_count,
      updatedAt: repo.updated_at,
    }));

    return {
      status: "live",
      username,
      profileUrl,
      fetchedAt,
      methodology: METHODOLOGY_NOTE,
      profile: {
        name: userData.name,
        avatarUrl: userData.avatar_url,
        bio: userData.bio,
        publicRepos: userData.public_repos,
        followers: userData.followers,
        following: userData.following,
      },
      repos,
      languageDistribution,
    };
  } catch {
    return {
      status: "unavailable",
      username,
      profileUrl,
      fetchedAt,
      methodology: METHODOLOGY_NOTE,
      errorMessage:
        "Unable to reach GitHub API from this environment. Direct profile link and resume-documented milestones remain available.",
      repos: [],
      languageDistribution: [],
    };
  }
}
