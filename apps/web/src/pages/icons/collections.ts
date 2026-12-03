import {
  ALL_ICON_CATEGORIES,
  ALL_ICONS,
  type IconCategory,
  type IconCategorySlug,
} from "@tec-triad/iconforge-core";
import type { IconCollectionId } from "./types";

export interface IconCollectionMeta {
  readonly id: IconCollectionId;
  readonly label: string;
  readonly shortLabel: string;
  readonly description: string;
  readonly categories: readonly IconCategorySlug[];
}

export const ICON_COLLECTIONS: readonly IconCollectionMeta[] = [
  {
    id: "all",
    label: "All Icons",
    shortLabel: "All",
    description: "Browse the complete IconForge vector library across every domain.",
    categories: [],
  },
  {
    id: "core-ui",
    label: "Core UI",
    shortLabel: "Core UI",
    description: "Interface primitives, navigation, arrows, files, messaging, and devices.",
    categories: [
      "general",
      "navigation",
      "arrows",
      "files",
      "productivity",
      "communication",
      "social",
      "hardware",
      "weather",
      "miscellaneous",
    ],
  },
  {
    id: "enterprise",
    label: "Enterprise & ERP",
    shortLabel: "Enterprise & ERP",
    description: "SaaS approvals, finance ledgers, payments, commerce, academics, analytics, and logistics.",
    categories: [
      "business",
      "finance",
      "banking",
      "ecommerce",
      "education",
      "analytics",
      "logistics",
    ],
  },
  {
    id: "frontend-dev",
    label: "Languages & UI",
    shortLabel: "Languages & UI",
    description: "Programming languages, frontend frameworks, mobile toolkits, CMS, and design.",
    categories: [
      "development",
      "languages",
      "frontend",
      "mobile",
      "design",
      "cms",
    ],
  },
  {
    id: "backend-ai",
    label: "Backend, Data & AI",
    shortLabel: "Backend & AI",
    description: "Server runtimes, databases, data pipelines, and AI/LLM ecosystems.",
    categories: ["backend", "databases", "data-engineering", "ai"],
  },
  {
    id: "cloud-ops",
    label: "Cloud & DevOps",
    shortLabel: "Cloud & DevOps",
    description: "Cloud platforms, containers, IaC, CI/CD, VCS, testing, and observability.",
    categories: [
      "cloud",
      "devops",
      "iac",
      "cicd",
      "vcs",
      "packages",
      "ides",
      "testing",
      "monitoring",
      "virtualization",
    ],
  },
  {
    id: "security-web3",
    label: "Security & Web3",
    shortLabel: "Security & Web3",
    description: "Zero-trust identity, secret vaults, compliance, and blockchain protocols.",
    categories: ["cybersecurity", "web3"],
  },
  {
    id: "favorites",
    label: "Starred",
    shortLabel: "Starred",
    description: "Your bookmarked icons saved during this session.",
    categories: [],
  },
];

export const CATEGORY_COUNTS: Record<string, number> = ALL_ICONS.reduce<Record<string, number>>(
  (acc: Record<string, number>, icon): Record<string, number> => {
    acc[icon.category] = (acc[icon.category] || 0) + 1;
    return acc;
  },
  {},
);

export const ACTIVE_CATEGORIES: readonly IconCategory[] = ALL_ICON_CATEGORIES.filter(
  (category: IconCategory): boolean => (CATEGORY_COUNTS[category.id] || 0) > 0,
);

export function getCollectionIconCount(
  collectionId: IconCollectionId,
  favoritesCount: number,
): number {
  if (collectionId === "all") {
    return ALL_ICONS.length;
  }
  if (collectionId === "favorites") {
    return favoritesCount;
  }
  const collection: IconCollectionMeta | undefined = ICON_COLLECTIONS.find(
    (item: IconCollectionMeta): boolean => item.id === collectionId,
  );
  if (!collection) {
    return 0;
  }
  return collection.categories.reduce(
    (sum: number, slug: IconCategorySlug): number => sum + (CATEGORY_COUNTS[slug] || 0),
    0,
  );
}

export function getCollectionForCategory(category: IconCategorySlug): IconCollectionId {
  const match: IconCollectionMeta | undefined = ICON_COLLECTIONS.find(
    (item: IconCollectionMeta): boolean => item.categories.includes(category),
  );
  return match ? match.id : "all";
}

export function getCategoriesForCollection(collectionId: IconCollectionId): readonly IconCategory[] {
  if (collectionId === "all" || collectionId === "favorites") {
    return ACTIVE_CATEGORIES;
  }
  const collection: IconCollectionMeta | undefined = ICON_COLLECTIONS.find(
    (item: IconCollectionMeta): boolean => item.id === collectionId,
  );
  if (!collection) {
    return [];
  }
  return ACTIVE_CATEGORIES.filter((cat: IconCategory): boolean =>
    collection.categories.includes(cat.id),
  );
}
