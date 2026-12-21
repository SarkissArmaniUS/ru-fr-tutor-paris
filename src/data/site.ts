import type { SiteConfig } from "@/types";
import { LEGAL_INFO } from "@/config/legal";

export const site: SiteConfig = {
  url: "https://example.com",
  ogImage: "/og-image.jpg",
  email: LEGAL_INFO.email,
};
