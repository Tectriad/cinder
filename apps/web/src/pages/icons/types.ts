import type { IconDefinition, IconVariant, IconCategorySlug } from "@tec-triad/iconforge-core";

export type IconCollectionId =
  | "all"
  | "core-ui"
  | "enterprise"
  | "frontend-dev"
  | "backend-ai"
  | "cloud-ops"
  | "security-web3"
  | "favorites";

export interface IconExplorerState {
  searchTerm: string;
  selectedCollection: IconCollectionId;
  selectedCategory: IconCategorySlug | "all";
  selectedVariant: IconVariant;
  iconSize: number;
  strokeWidth: number;
  primaryColor: string;
  secondaryColor: string;
  selectedIcon: IconDefinition | null;
  selectedIconsBatch: string[];
  favorites: string[];
}
