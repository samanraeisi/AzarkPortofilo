import type { Locale } from "@/lib/locale";

export type Localized<T> = Record<Locale, T>;

/**
 * Editorial state. Only `published` content is ever rendered, and anything
 * marked `needs-verification` is treated as unpublished regardless of status.
 */
export type PublicationStatus =
  | "published"
  | "draft"
  | "hidden"
  | "needs-verification";

export type EvidenceLevel =
  | "snapshot-backed"
  | "owner-provided"
  | "proposed-copy"
  | "needs-verification";

export interface EditorialMeta {
  publicationStatus: PublicationStatus;
  evidenceLevel: EvidenceLevel;
  /** ISO date on which the owner approved this copy for publication. */
  ownerApprovedAt: string | null;
  lastReviewedAt: string;
  /** Internal only — never rendered to visitors. */
  notes?: string;
}

export interface Asset {
  src: string;
  alt: Localized<string>;
  caption?: Localized<string>;
  source: string;
  permission: "granted" | "pending";
}

export interface Profile {
  displayName: string;
  title: Localized<string>;
  tagline: Localized<string>;
  /** `null` until the owner supplies a public address. Never guessed. */
  email: string | null;
  /** Empty until exact, verified public URLs are supplied. */
  socialLinks: Array<{ label: string; href: string }>;
  portrait: Asset | null;
}

export type ProjectStatusKind =
  | "rnd"
  | "in-development"
  | "legacy"
  | "live"
  | "concept";

export interface ProjectArchitecture {
  title: Localized<string>;
  /** Language-neutral naming sequence, rendered left-to-right. */
  sequence: string;
  areas: Localized<string[]>;
  caption: Localized<string>;
}

export interface ProjectWorkflow {
  title: Localized<string>;
  steps: Localized<string[]>;
}

export type EvidenceVisual = "architecture" | "workflow" | "layers";

export interface EvidenceItem {
  id: string;
  /** Conceptual illustrations are always labelled as such in the UI. */
  kind: "conceptual" | "screenshot";
  title: Localized<string>;
  caption: Localized<string>;
  visual: EvidenceVisual;
  asset?: Asset;
}

export interface ProjectLink {
  label: Localized<string>;
  href: string;
}

export interface Project {
  slug: string;
  order: number;
  featured: boolean;
  status: ProjectStatusKind;
  name: string;
  category: Localized<string>;
  projectType: Localized<string>;
  summary: Localized<string>;
  problem?: Localized<string>;
  vision?: Localized<string>;
  approach?: Localized<string>;
  role?: Localized<string>;
  challenges?: Localized<string>;
  statusNote: Localized<string>;
  stackNote: Localized<string>;
  /** Only technologies that are verified for this project. */
  technologies: string[];
  architecture?: ProjectArchitecture;
  workflow?: ProjectWorkflow;
  evidence: EvidenceItem[];
  links: ProjectLink[];
  editorial: EditorialMeta;
}

export interface Capability {
  id: string;
  order: number;
  title: Localized<string>;
  description: Localized<string>;
  problemSolved: Localized<string>;
  editorial: EditorialMeta;
}

export type ExperimentStatus =
  | "experiment"
  | "prototype"
  | "research-note"
  | "paused"
  | "archived";

export interface Experiment {
  id: string;
  name: string;
  exploration: Localized<string>;
  relevance: Localized<string>;
  status: ExperimentStatus;
  relatedProjectSlug?: string;
  editorial: EditorialMeta;
}

export interface ArticleBlock {
  type: "paragraph" | "heading" | "quote";
  text: string;
}

export interface Article {
  slug: string;
  locale: Locale;
  /** Connects genuine translations of the same piece across locales. */
  translationKey: string;
  title: string;
  excerpt: string;
  topic: string;
  tags: string[];
  body: ArticleBlock[];
  publishedAt: string;
  updatedAt?: string;
  /** Only set when it is genuinely computed from the body. */
  readingTimeMinutes?: number;
  cover?: Asset;
  relatedProjectSlug?: string;
  editorial: EditorialMeta;
}
