import React from "react";
import OpenSourceList, { PullRequestItem } from "./OpenSourceList";

const GITHUB_USERNAME = "vedant005";

const FALLBACK_PRS: PullRequestItem[] = [
  {
    title: "Feat: MCP addition",
    html_url: "https://github.com/Vedant005/Anikastha/pull/4",
    repo: "Vedant005/Anikastha",
    number: 4,
    merged: true,
    closed_at: "2026-11-26T06:50:10Z",
  },
  {
    title: "Feat/new UI",
    html_url: "https://github.com/Vedant005/Anikastha/pull/2",
    repo: "Vedant005/Anikastha",
    number: 2,
    merged: true,
    closed_at: "2026-11-14T17:32:16Z",
  },
  {
    title: "Feat/new and enhance dashboard UI",
    html_url: "https://github.com/Vedant005/Anikastha/pull/1",
    repo: "Vedant005/Anikastha",
    number: 1,
    merged: false,
    closed_at: "2026-11-13T09:48:11Z",
  },
  {
    title: "Fix/singleton nav id bug",
    html_url: "https://github.com/directus/directus/pull/28478",
    repo: "directus/directus",
    number: 28478,
    merged: false,
    closed_at: "2026-11-11T11:05:16Z",
  },
  {
    title: "Fix duplicate scrollbars in rich-text formats dropdown",
    html_url: "https://github.com/directus/directus/pull/28375",
    repo: "directus/directus",
    number: 28375,
    merged: true,
    closed_at: "2026-10-21T12:00:57Z",
  },
  {
    title: "Feat: Init Multi language support in theme",
    html_url: "https://github.com/logchimp/logchimp/pull/1187",
    repo: "logchimp/logchimp",
    number: 1187,
    merged: false,
    closed_at: "2026-09-21T16:24:35Z",
  },
  {
    title: "Feat: Add Cursor pagination (with offset) for filterPost api",
    html_url: "https://github.com/logchimp/logchimp/pull/1424",
    repo: "logchimp/logchimp",
    number: 1424,
    merged: false,
    closed_at: "2026-08-30T13:34:56Z",
  },
  {
    title: "Fix: reset email branding",
    html_url: "https://github.com/logchimp/logchimp/pull/1461",
    repo: "logchimp/logchimp",
    number: 1461,
    merged: true,
    closed_at: "2026-02-27T16:42:50Z",
  },
  {
    title: "Blacklist domain check using environment variable",
    html_url: "https://github.com/logchimp/logchimp/pull/1078",
    repo: "logchimp/logchimp",
    number: 1078,
    merged: true,
    closed_at: "2026-01-23T05:57:01Z",
  },
  {
    title: "Feat: Sitemap",
    html_url: "https://github.com/logchimp/docs/pull/422",
    repo: "logchimp/docs",
    number: 422,
    merged: true,
    closed_at: "2026-01-18T09:19:12Z",
  },
  {
    title: "Refactor: Use generateUsername helper function",
    html_url: "https://github.com/logchimp/logchimp/pull/1497",
    repo: "logchimp/logchimp",
    number: 1497,
    merged: true,
    closed_at: "2025-11-20T07:22:32Z",
  },
  {
    title: "Test: Integration tests for POST api/auth/password",
    html_url: "https://github.com/logchimp/logchimp/pull/1235",
    repo: "logchimp/logchimp",
    number: 1235,
    merged: true,
    closed_at: "2025-09-19T14:58:42Z",
  },
  {
    title: "refactor: Moved biome steps in test.yml as separate workflow file",
    html_url: "https://github.com/logchimp/logchimp/pull/1328",
    repo: "logchimp/logchimp",
    number: 1328,
    merged: true,
    closed_at: "2025-09-25T10:12:14Z",
  },
  {
    title: "Feat: Add loading skeleton on lazy-loading roadmaps on public page",
    html_url: "https://github.com/logchimp/logchimp/pull/1330",
    repo: "logchimp/logchimp",
    number: 1330,
    merged: true,
    closed_at: "2025-10-24T06:41:55Z",
  },
  {
    title: "Fix : Viewer Vote status can now be retrieved only by the authenticated/logged in user",
    html_url: "https://github.com/logchimp/logchimp/pull/1418",
    repo: "logchimp/logchimp",
    number: 1418,
    merged: false,
    closed_at: "2025-10-24T07:32:10Z",
  },
  {
    title: "Moved docker-compose.(dev|ci).yml file to docker/local directory",
    html_url: "https://github.com/logchimp/logchimp/pull/1339",
    repo: "logchimp/logchimp",
    number: 1339,
    merged: true,
    closed_at: "2025-11-06T15:33:02Z",
  },
  {
    title: "Refactor: Replaced omgopass package with nanoid generator",
    html_url: "https://github.com/logchimp/logchimp/pull/1473",
    repo: "logchimp/logchimp",
    number: 1473,
    merged: true,
    closed_at: "2025-11-09T09:04:26Z",
  },
  {
    title: "feat(dashboard): add confirmation dialog for board deletion",
    html_url: "https://github.com/logchimp/logchimp/pull/1434",
    repo: "logchimp/logchimp",
    number: 1434,
    merged: true,
    closed_at: "2025-11-12T07:07:06Z",
  },
  {
    title: "Feat: Show confirmation dialog before deleting roadmap",
    html_url: "https://github.com/logchimp/logchimp/pull/1435",
    repo: "logchimp/logchimp",
    number: 1435,
    merged: true,
    closed_at: "2025-11-12T07:45:09Z",
  },
  {
    title: 'fix: Create unique username with nanoid to avoid violation of unique constraint "users_username_unique"',
    html_url: "https://github.com/logchimp/logchimp/pull/1427",
    repo: "logchimp/logchimp",
    number: 1427,
    merged: true,
    closed_at: "2025-11-13T16:43:47Z",
  },
  {
    title: "Feat: Add migration as a separate service",
    html_url: "https://github.com/logchimp/logchimp/pull/1471",
    repo: "logchimp/logchimp",
    number: 1471,
    merged: true,
    closed_at: "2025-11-15T12:55:24Z",
  },
  {
    title: "Fix UI",
    html_url: "https://github.com/logchimp/logchimp/pull/1303",
    repo: "logchimp/logchimp",
    number: 1303,
    merged: false,
    closed_at: "2025-11-18T12:18:54Z",
  },
  {
    title: "Feat: sitemap feature",
    html_url: "https://github.com/logchimp/docs/pull/404",
    repo: "logchimp/docs",
    number: 404,
    merged: false,
    closed_at: "2025-11-15T17:38:11Z",
  },
  {
    title: "Refactor: Change docker compose directory",
    html_url: "https://github.com/logchimp/docs/pull/412",
    repo: "logchimp/docs",
    number: 412,
    merged: true,
    closed_at: "2025-11-08T09:55:08Z",
  },
  {
    title: "feat(dashboard): add confirmation dialog for board deletion",
    html_url: "https://github.com/logchimp/logchimp/pull/1429",
    repo: "logchimp/logchimp",
    number: 1429,
    merged: false,
    closed_at: "2025-10-24T06:43:09Z",
  },
  {
    title: "Fix : Kept private roadmaps hidden in public view page",
    html_url: "https://github.com/logchimp/logchimp/pull/1016",
    repo: "logchimp/logchimp",
    number: 1016,
    merged: false,
    closed_at: "2025-09-08T13:53:53Z",
  },
  {
    title: "feat: New utility function to create role with permissions for tests",
    html_url: "https://github.com/logchimp/logchimp/pull/1112",
    repo: "logchimp/logchimp",
    number: 1112,
    merged: true,
    closed_at: "2025-08-31T14:10:17Z",
  },
  {
    title: "feat: show alert in roles page when creating role with role:assign permission",
    html_url: "https://github.com/logchimp/logchimp/pull/1117",
    repo: "logchimp/logchimp",
    number: 1117,
    merged: true,
    closed_at: "2025-09-02T02:28:42Z",
  },
  {
    title: "Fix aside column stretch and introduced sticky feature to aside column",
    html_url: "https://github.com/logchimp/logchimp/pull/1190",
    repo: "logchimp/logchimp",
    number: 1190,
    merged: true,
    closed_at: "2025-09-13T14:32:50Z",
  },
  {
    title: "refactor: remove unused import of withDefaults in PostItem.vue and BreadcrumbItem.vue components",
    html_url: "https://github.com/logchimp/logchimp/pull/1042",
    repo: "logchimp/logchimp",
    number: 1042,
    merged: true,
    closed_at: "2025-08-13T17:57:35Z",
  },
  {
    title: "Fix : Kept private roadmaps hidden on public view",
    html_url: "https://github.com/logchimp/logchimp/pull/1015",
    repo: "logchimp/logchimp",
    number: 1015,
    merged: false,
    closed_at: "2025-08-01T16:21:49Z",
  },
  {
    title: "test: Wrote integration test updating user name (with length check)",
    html_url: "https://github.com/logchimp/logchimp/pull/978",
    repo: "logchimp/logchimp",
    number: 978,
    merged: true,
    closed_at: "2025-07-31T05:24:15Z",
  },
];

type GitHubSearchItem = {
  title: string;
  html_url: string;
  number: number;
  closed_at: string | null;
  repository_url: string;
  pull_request?: {
    merged_at?: string | null;
  };
};

async function getPullRequests(): Promise<PullRequestItem[]> {
  const mergedFallback = FALLBACK_PRS.filter((pr) => pr.merged);

  try {
    const res = await fetch(
      `https://api.github.com/search/issues?q=is:pr+is:merged+author:${GITHUB_USERNAME}+is:public+archived:false&sort=updated&order=desc&per_page=100`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "vedant-portfolio",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) return mergedFallback;

    const data = (await res.json()) as { items?: GitHubSearchItem[] };
    if (!Array.isArray(data.items) || data.items.length === 0) {
      return mergedFallback;
    }

    return data.items
      .filter((item) => Boolean(item.pull_request?.merged_at))
      .map((item) => ({
        title: item.title,
        html_url: item.html_url,
        number: item.number,
        repo: item.repository_url.replace("https://api.github.com/repos/", ""),
        merged: true,
        closed_at: item.closed_at ?? "",
      }));
  } catch {
    return mergedFallback;
  }
}

export default async function OpenSource() {
  const pullRequests = await getPullRequests();
  return <OpenSourceList pullRequests={pullRequests} />;
}
