// Open source contributions. Add a new entry to the top of the list for each project.
// Keep `status` honest. 'merged': the commit is in the project under my name. 'implemented': the
// maintainer made the change in their own commit. 'declined': turned down.

export type PrStatus = 'open' | 'merged' | 'implemented' | 'declined';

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
  implemented: 'Implemented by maintainer',
  declined: 'Declined, by design',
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
      'My competition-prep drill setup had grown three workarounds, so I traced each one to its cause in an unfamiliar legacy JavaScript codebase and sent three small pull requests. One was merged, and the maintainer implemented a second himself.',
    summary:
      'My competition-prep drill setup had grown three workarounds: a reload helper, a custom "Retry last" button, and a habit of deleting fake solves. I traced each one to its cause in an unfamiliar legacy JavaScript codebase and sent a fix upstream. The Stackmat fix was merged, the maintainer implemented the reload fix in his own commit, and he declined the third because the behavior is by design. I reproduced every problem on the unchanged code before testing a fix, tested the Stackmat fix on simulated signals and then on my own timer, and split the work into three small pull requests to match how the maintainer merges outside changes.',
    writeup: '/writing/cstimer-input-scrambles/',
    prs: [
      {
        number: 579,
        title: 'keep pasted input scrambles across page reloads',
        href: 'https://github.com/cs0x7f/cstimer/pull/579',
        status: 'implemented',
        what: 'A pasted scramble list survives a reload instead of being lost.',
      },
      {
        number: 580,
        title: "don't skip the current scramble after solving the last one",
        href: 'https://github.com/cs0x7f/cstimer/pull/580',
        status: 'declined',
        what: 'Would have kept the waiting scramble after solving the previous ("last") one.',
      },
      {
        number: 581,
        title: "stackmat: don't log the timer's old result after reconnecting",
        href: 'https://github.com/cs0x7f/cstimer/pull/581',
        status: 'merged',
        what: 'A reload no longer logs the Stackmat timer\'s old result as a phantom solve.',
      },
    ],
  },
];
