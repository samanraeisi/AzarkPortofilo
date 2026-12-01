import type { Profile } from "@/types/content";

/**
 * Owner-controlled identity data.
 *
 * `email` stays `null` and `socialLinks` stays empty until the owner supplies
 * verified public values — nothing here is guessed.
 */
export const profile: Profile = {
  displayName: "AZARK",
  title: {
    en: "Systems Engineer · AI Systems & Product Builder",
    fa: "مهندس سیستم · سازنده سیستم‌های هوش مصنوعی و محصولات فناوری",
  },
  tagline: {
    en: "Build What You Envision.",
    fa: "چیزی را که تصور می‌کنی، بساز.",
  },
  email: null,
  socialLinks: [],
  portrait: null,
};
