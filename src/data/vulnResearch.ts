/**
 * Vulnerability research & disclosure.
 *
 * HONESTY RULE FOR THIS FILE: every entry is either (a) something publicly
 * verifiable, linked from `evidence`, or (b) explicitly described as embargoed
 * or unpublished. Do not add a count of reports, a severity, a vendor name or a
 * CVE unless there is a public artefact to link. An unverifiable claim on a
 * security portfolio is worse than no claim — program owners and hiring
 * managers check, and this file is the first thing they would read.
 *
 * `publicCredit` stays empty until there is something real to put in it. The UI
 * renders an explicit "nothing public yet" state rather than hiding the section,
 * because saying so plainly is the credible move.
 */

export type ResearchArea = {
  title: string;
  detail: string;
};

export const researchAreas: ResearchArea[] = [
  {
    title: "Access control & authorization",
    detail:
      "Broken object-level and function-level authorization, privilege escalation between roles, missing four-eyes checks on sensitive operations. This is the area I test most, because it is where I have built the defensive side.",
  },
  {
    title: "Workflow & business-logic abuse",
    detail:
      "State-machine flaws, race conditions in approval and reset flows, and operations that are individually authorized but unsafe in sequence.",
  },
  {
    title: "Identity & session handling",
    detail:
      "Session fixation and lifetime issues, token handling, and authentication bypass paths in multi-tenant and agent-driven systems.",
  },
  {
    title: "Agent & AI-system security",
    detail:
      "Identity and privilege abuse in autonomous agents, mapped to OWASP Agentic AI (ASI03). Chokepoint exists to test these assumptions defensively.",
  },
];

/**
 * Publicly verifiable security contributions. Unlike embargoed findings these
 * can be linked and checked today, so they lead the section.
 */
export type Evidence = {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  verifiable: string;
};

export const evidence: Evidence[] = [
  {
    title: "Upstream patch to ncompress (TOCTOU hardening)",
    description:
      "A security-hardening patch to the classic Unix compress utility. Adds O_NOFOLLOW so a symlink substituted after lstat() is not followed, O_NONBLOCK so a path raced to a FIFO cannot hang the process, and an fstat check confirming the opened descriptor is still the same regular file inspected moments earlier. Verified locally: the upstream test suite passes, a 300 KB round-trip compresses and restores exactly, and the build produces no new compiler warnings versus upstream.",
    href: "https://github.com/Nyaenya-Devine/ncompress/commit/dd45ae4",
    linkLabel: "Read the commit",
    verifiable: "Public commit — diff, build and test results are reproducible.",
  },
  {
    title: "Chokepoint — least-privilege control plane",
    description:
      "A defensive system built to prove the controls I test for: distinct-requester approval, context-bound mandates, and an HMAC-signed hash-chained audit ledger with explainable anomaly detection. 34 automated tests assert the security properties rather than the happy path.",
    href: "/projects/chokepoint",
    linkLabel: "Case study",
    verifiable: "Public source and live demo.",
  },
  {
    title: "Published disclosure policies",
    description:
      "SECURITY.md, security.txt and a coordinated-disclosure policy published across the projects in this account, so anyone who finds a flaw in my own work has a defined way to report it.",
    href: "https://github.com/Nyaenya-Devine/chokepoint/blob/main/public/SECURITY.md",
    linkLabel: "View policy",
    verifiable: "Published in each repository.",
  },
];

/**
 * Platform profile. The live page is the source of truth for the numbers, so
 * they are stamped with the date they were read and always linked. Do not bump
 * them without re-reading the profile.
 */
export const platformProfile = {
  platform: "YesWeHack",
  handle: "SnakeBOT",
  href: "https://yeswehack.com/hunters/SnakeBOT",
  kycVerified: true,
  joined: "2026",
  /** Figures as displayed on the public profile on 2026-10-18. */
  asOf: "2026-10-18",
  reports: 1,
  points: 102,
  rank: 7289,
};

/**
 * Findings listed on the public YesWeHack track record. Program names are not
 * published on the profile, so they are not named here either — naming an
 * affected vendor that the program has not disclosed would breach the very
 * policy the rest of this page commits to.
 */
export type PublicCredit = {
  title: string;
  vendor: string;
  reference: string;
  href: string;
  /** YesWeHack's own status for the report, quoted verbatim. */
  status: string;
  date: string;
};

export const publicCredit: PublicCredit[] = [
  {
    title: "Insecure Direct Object Reference (IDOR)",
    vendor: "YesWeHack program — not publicly named",
    reference: "CWE-639. Reported 6 Nov 2026; YesWeHack lists this report as Closed.",
    href: "https://yeswehack.com/hunters/SnakeBOT",
    status: "Closed",
    date: "6 Nov 2026",
  },
  {
    title: "Insecure Direct Object Reference (IDOR)",
    vendor: "YesWeHack program — not publicly named",
    reference:
      "CWE-639. Reported 27 Oct 2026 and still shown as New, i.e. in triage. Listed because the platform shows it, not as an accepted finding.",
    href: "https://yeswehack.com/hunters/SnakeBOT",
    status: "New (in triage)",
    date: "27 Oct 2026",
  },
];

export const disclosureStatement =
  "Findings are reported through each vendor's own process and stay confidential until the vendor chooses to disclose. Nothing on this page describes an undisclosed vulnerability, an affected product, or a program's scope.";
