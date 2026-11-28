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

export const VERIFIED_GITHUB_REPOS: GitHubRepoSummary[] = [
  {
    id: 1,
    name: "Dhanush_Portfolio",
    description: "Dhanush Kumar Boopathi — Portfolio 2.0 web application.",
    htmlUrl: "https://github.com/Dhanush-hub-alt/Dhanush_Portfolio",
    language: "TypeScript",
    stargazersCount: 0,
    forksCount: 0,
    updatedAt: "2026-11-28T00:00:00Z",
  },
  {
    id: 2,
    name: "AgriCareAI",
    description: "AI-powered crop disease detection and multilingual platform.",
    htmlUrl: "https://github.com/Dhanush-hub-alt/AgriCareAI",
    language: "Python",
    stargazersCount: 0,
    forksCount: 0,
    updatedAt: "2026-01-01T00:00:00Z",
  },
  {
    id: 3,
    name: "C2C-Guard",
    description: "Car-to-Car Emergency Communication System.",
    htmlUrl: "https://github.com/Dhanush-hub-alt/C2C-Guard",
    language: "JavaScript",
    stargazersCount: 0,
    forksCount: 0,
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: 4,
    name: "DayMark",
    description: "TypeScript web project on GitHub.",
    htmlUrl: "https://github.com/Dhanush-hub-alt/DayMark",
    language: "TypeScript",
    stargazersCount: 0,
    forksCount: 0,
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: 5,
    name: "Hannah-s-Portfolio",
    description: "TypeScript portfolio repository on GitHub.",
    htmlUrl: "https://github.com/Dhanush-hub-alt/Hannah-s-Portfolio",
    language: "TypeScript",
    stargazersCount: 0,
    forksCount: 0,
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: 6,
    name: "Java-Programming",
    description: "Java programming exercises and problem solutions.",
    htmlUrl: "https://github.com/Dhanush-hub-alt/Java-Programming",
    language: "Java",
    stargazersCount: 0,
    forksCount: 0,
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: 7,
    name: "openfabric-auth-service",
    description: "Python authentication service repository.",
    htmlUrl: "https://github.com/Dhanush-hub-alt/openfabric-auth-service",
    language: "Python",
    stargazersCount: 0,
    forksCount: 0,
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: 8,
    name: "Portfolio",
    description: "Previous portfolio website repository on GitHub Pages.",
    htmlUrl: "https://github.com/Dhanush-hub-alt/Portfolio",
    language: "TypeScript",
    stargazersCount: 0,
    forksCount: 0,
    updatedAt: "2025-01-01T00:00:00Z",
  },
];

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
        next: { revalidate: 300 },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100&type=owner`,
        {
          headers,
          next: { revalidate: 300 },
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
          "GitHub API rate limit reached; showing verified public repository catalog.",
        repos: VERIFIED_GITHUB_REPOS,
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
        errorMessage: `GitHub API returned status ${userRes.status}/${reposRes.status}; showing verified repository links.`,
        repos: VERIFIED_GITHUB_REPOS,
        languageDistribution: [],
      };
    }

    const userData = (await userRes.json()) as RawGitHubUser;
    const rawRepos = (await reposRes.json()) as RawGitHubRepo[];

    const ownRepos = rawRepos.filter((repo) => !repo.fork);
    const repos: GitHubRepoSummary[] = ownRepos.map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      htmlUrl: repo.html_url,
      language: repo.language,
      stargazersCount: repo.stargazers_count,
      forksCount: repo.forks_count,
      updatedAt: repo.updated_at,
    }));

    // Ensure Dhanush_Portfolio is always represented in the displayed repository list
    if (!repos.some((r) => r.name.toLowerCase() === "dhanush_portfolio")) {
      repos.unshift(VERIFIED_GITHUB_REPOS[0]!);
    }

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
      .sort((a, b) => b.repoCount - a.repoCount);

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
        publicRepos: Math.max(userData.public_repos, repos.length),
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
        "Unable to reach live GitHub API from this environment; showing verified repository links.",
      repos: VERIFIED_GITHUB_REPOS,
      languageDistribution: [],
    };
  }
}
