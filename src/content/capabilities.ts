import type { Capability } from "@/types/content";

/**
 * Capability visibility is explicit. Entries marked `draft` are intentionally
 * excluded from the site until the owner confirms they are real offerings.
 */
export const capabilities: Capability[] = [
  {
    id: "software-backend",
    order: 1,
    title: {
      en: "Software & Backend Engineering",
      fa: "مهندسی نرم‌افزار و بک‌اند",
    },
    description: {
      en: "Application logic, APIs and data models built to stay understandable as they grow.",
      fa: "منطق اپلیکیشن، APIها و مدل‌های داده‌ای که با رشد پروژه خوانا می‌مانند.",
    },
    problemSolved: {
      en: "Systems that became hard to change because their boundaries were never decided.",
      fa: "سیستم‌هایی که تغییرناپذیر شده‌اند، چون مرزهایشان هرگز تعیین نشده است.",
    },
    editorial: {
      publicationStatus: "published",
      evidenceLevel: "owner-provided",
      ownerApprovedAt: "2026-11-30",
      lastReviewedAt: "2026-11-30",
    },
  },
  {
    id: "system-architecture",
    order: 2,
    title: {
      en: "System Architecture",
      fa: "معماری سیستم",
    },
    description: {
      en: "Shaping the structure of a solution before the implementation details lock it in.",
      fa: "شکل‌دادن به ساختار یک راه‌حل، پیش از آنکه جزئیات پیاده‌سازی آن را قفل کند.",
    },
    problemSolved: {
      en: "Decisions that look local but quietly constrain the whole product.",
      fa: "تصمیم‌هایی که محلی به‌نظر می‌رسند اما بی‌صدا کل محصول را محدود می‌کنند.",
    },
    editorial: {
      publicationStatus: "published",
      evidenceLevel: "owner-provided",
      ownerApprovedAt: "2026-11-30",
      lastReviewedAt: "2026-11-30",
    },
  },
  {
    id: "ai-systems",
    order: 3,
    title: {
      en: "AI Systems & Agent Development",
      fa: "سیستم‌های هوش مصنوعی و توسعه عامل",
    },
    description: {
      en: "Agent workflows with memory, planning and governed execution rather than a single prompt.",
      fa: "جریان کار عامل‌ها با حافظه، برنامه‌ریزی و اجرای کنترل‌شده، به‌جای یک درخواست واحد.",
    },
    problemSolved: {
      en: "Prototypes that impress in a demo but cannot be trusted with a real task.",
      fa: "نمونه‌هایی که در نمایش خوب به‌نظر می‌رسند اما نمی‌توان کار واقعی به آن‌ها سپرد.",
    },
    editorial: {
      publicationStatus: "published",
      evidenceLevel: "owner-provided",
      ownerApprovedAt: "2026-11-30",
      lastReviewedAt: "2026-11-30",
    },
  },
  {
    id: "product-development",
    order: 4,
    title: {
      en: "Digital Product Development",
      fa: "توسعه محصول دیجیتال",
    },
    description: {
      en: "Turning a validated direction into an interface and a working product surface.",
      fa: "تبدیل یک جهت تأییدشده به رابط کاربری و سطحی از محصول که واقعاً کار می‌کند.",
    },
    problemSolved: {
      en: "Ideas that stay in documents because nobody built the first testable version.",
      fa: "ایده‌هایی که در سند باقی می‌مانند، چون کسی اولین نسخه قابل آزمایش را نساخته است.",
    },
    editorial: {
      publicationStatus: "published",
      evidenceLevel: "owner-provided",
      ownerApprovedAt: "2026-11-30",
      lastReviewedAt: "2026-11-30",
    },
  },
  {
    id: "technical-consulting",
    order: 5,
    title: {
      en: "Technical Consulting",
      fa: "مشاوره فنی",
    },
    description: {
      en: "A second opinion on architecture, feasibility and technical direction.",
      fa: "یک نظر دوم درباره معماری، امکان‌سنجی و جهت فنی.",
    },
    problemSolved: {
      en: "Technical choices made without a clear view of their long-term cost.",
      fa: "تصمیم‌های فنی که بدون دید روشن نسبت به هزینه بلندمدت آن‌ها گرفته می‌شوند.",
    },
    editorial: {
      publicationStatus: "draft",
      evidenceLevel: "proposed-copy",
      ownerApprovedAt: null,
      lastReviewedAt: "2026-11-30",
      notes:
        "Hidden until the owner confirms availability, scope and commercial terms for consulting work.",
    },
  },
  {
    id: "business-strategy",
    order: 6,
    title: {
      en: "Business & Product Strategy",
      fa: "استراتژی کسب‌وکار و محصول",
    },
    description: {
      en: "Product direction and positioning for technology-led work.",
      fa: "جهت محصول و جایگاه‌یابی برای کارهای فناوری‌محور.",
    },
    problemSolved: {
      en: "A capable product that nobody can explain in one sentence.",
      fa: "محصولی توانمند که هیچ‌کس نمی‌تواند در یک جمله توضیحش دهد.",
    },
    editorial: {
      publicationStatus: "draft",
      evidenceLevel: "needs-verification",
      ownerApprovedAt: null,
      lastReviewedAt: "2026-11-30",
      notes:
        "Requires proof of commercial readiness and approved examples before publication.",
    },
  },
  {
    id: "digital-marketing",
    order: 7,
    title: {
      en: "Digital Marketing Strategy",
      fa: "استراتژی بازاریابی دیجیتال",
    },
    description: {
      en: "Marketing direction for digital products.",
      fa: "جهت‌دهی بازاریابی برای محصولات دیجیتال.",
    },
    problemSolved: {
      en: "A product with no path to the people who need it.",
      fa: "محصولی که مسیری به مخاطب واقعی خود ندارد.",
    },
    editorial: {
      publicationStatus: "draft",
      evidenceLevel: "needs-verification",
      ownerApprovedAt: null,
      lastReviewedAt: "2026-11-30",
      notes:
        "Kept unpublished: no verified case examples or approved claims of outcomes.",
    },
  },
];
