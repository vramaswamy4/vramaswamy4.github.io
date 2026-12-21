// Open source contributions. Add a new entry to the top of the list for each project.
// Keep `status` honest: update a PR to 'merged' or 'closed' only after it actually is.

export type PrStatus = 'open' | 'merged' | 'closed';

export interface PullRequest {
  number: number;
  title: string;
  href: string;
  status: PrStatus;
  /** One plain line on what the fix does for a user. */
  what: string;
}

export interface Contribution {
  id: string;
  project: string;
  projectHref: string;
  repoHref: string;
  /** One line on what the project is. */
  about: string;
  when: string;
  language: string;
  /** Two sentences for the home page card. */
  short: string;
  summary: string;
  writeup?: string;
  prs: PullRequest[];
}

export const statusLabel: Record<PrStatus, string> = {
  open: 'Open, awaiting review',
  merged: 'Merged',
  closed: 'Closed',
};

export const contributions: Contribution[] = [
  {
    id: 'cstimer',
    project: 'csTimer',
    projectHref: 'https://cstimer.net',
    repoHref: 'https://github.com/cs0x7f/cstimer',
    about: 'The most-used open-source speedcubing timer, maintained by one person.',
    when: 'Dec 2026',
    language: 'JavaScript',
    short:
      'My competition-prep drill setup had grown three workarounds, and each one was hiding a real bug. I traced all three to their cause in an unfamiliar legacy JavaScript codebase and fixed them upstream.',
    summary:
      'My competition-prep drill setup had grown three workarounds: a reload helper, a custom "Retry last" button, and a habit of deleting fake solves. Each one was hiding a real bug, so I traced each to its cause in an unfamiliar legacy JavaScript codebase and fixed it upstream. I reproduced every bug on the unchanged code before testing a fix, tested the Stackmat fix on simulated signals and then on my own timer, and split the work into three small pull requests to match how the maintainer merges outside changes.',
    writeup: '/writing/cstimer-input-scrambles/',
    prs: [
      {
        number: 579,
        title: 'keep pasted input scrambles across page reloads',
        href: 'https://github.com/cs0x7f/cstimer/pull/579',
        status: 'open',
        what: 'A pasted scramble list survives a reload instead of being lost.',
      },
      {
        number: 580,
        title: "don't skip the current scramble after solving the last one",
        href: 'https://github.com/cs0x7f/cstimer/pull/580',
        status: 'open',
        what: 'Solving the previous ("last") scramble no longer drops the one waiting behind it.',
      },
      {
        number: 581,
        title: "stackmat: don't log the timer's old result after reconnecting",
        href: 'https://github.com/cs0x7f/cstimer/pull/581',
        status: 'open',
        what: 'A reload no longer logs the Stackmat timer\'s old result as a phantom solve.',
      },
    ],
  },
];
