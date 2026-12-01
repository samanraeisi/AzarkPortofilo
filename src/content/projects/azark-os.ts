import type { Project } from "@/types/content";

export const azarkOs: Project = {
  slug: "azark-os",
  order: 1,
  featured: true,
  status: "rnd",
  name: "AZARK OS",
  category: {
    en: "AI Systems · Agent Architecture · Systems Engineering",
    fa: "سیستم‌های هوش مصنوعی · معماری عامل · مهندسی سیستم",
  },
  projectType: {
    en: "Local-first AI Operating Environment",
    fa: "محیط عملیاتی هوش مصنوعی با رویکرد محلی‌محور",
  },
  summary: {
    en: "An evolving local-first AI environment exploring how agents, memory, planning, tools, and governed task execution can work together within a modular architecture.",
    fa: "یک محیط هوش مصنوعی محلی‌محور و در حال تکامل که بررسی می‌کند چگونه عامل‌ها، حافظه، برنامه‌ریزی، ابزارها و اجرای کنترل‌شده وظایف می‌توانند در کنار هم و در قالب یک معماری ماژولار کار کنند.",
  },
  problem: {
    en: "Most AI tooling is built around a single conversation and a hosted service. Work that spans several steps needs more than that: memory that persists, planning that can be inspected, and explicit control over which actions the system is allowed to take.",
    fa: "بیشتر ابزارهای هوش مصنوعی حول یک گفت‌وگوی واحد و یک سرویس میزبانی‌شده ساخته شده‌اند. کاری که چند مرحله ادامه دارد به چیزی بیش از این نیاز دارد: حافظه‌ای که باقی می‌ماند، برنامه‌ریزی‌ای که قابل بررسی باشد و کنترل صریح بر اینکه سیستم مجاز به انجام چه کارهایی است.",
  },
  approach: {
    en: "The work is organised around a set of cooperating areas rather than a single monolith: a core runtime, memory, planning, agent management, tools, governed task execution, and a model gateway. Each area is described as an architectural concern, not as a finished capability.",
    fa: "این کار حول مجموعه‌ای از حوزه‌های همکار شکل گرفته است، نه یک یکپارچه واحد: هسته اجرا، حافظه، برنامه‌ریزی، مدیریت عامل‌ها، ابزارها، اجرای کنترل‌شده وظایف و دروازه مدل. هر حوزه به‌عنوان یک دغدغه معماری توصیف می‌شود، نه یک قابلیت کامل‌شده.",
  },
  role: {
    en: "AZARK is the founder and primary architect of the AZARK OS initiative, shaping its system architecture, agent runtime, memory model, execution workflows, and product direction.",
    fa: "AZARK بنیان‌گذار و معمار اصلی ابتکار AZARK OS است و معماری سیستم، زمان‌اجرای عامل‌ها، مدل حافظه، جریان‌های اجرا و جهت محصول را شکل می‌دهد.",
  },
  challenges: {
    en: "Keeping the architecture honest is the hard part. It is easy to describe a system as complete because a module exists; separating what is implemented from what is planned is the real design work.",
    fa: "سخت‌ترین بخش، صادق نگه‌داشتن معماری است. آسان است که وجود یک ماژول را معادل کامل‌بودن سیستم بدانیم؛ کار واقعی طراحی، جدا کردن چیزی است که ساخته شده از چیزی که هنوز در برنامه است.",
  },
  statusNote: {
    en: "Research and development. Capability status per area has not been independently verified, so no area is labelled as complete.",
    fa: "در مرحله تحقیق و توسعه. وضعیت قابلیت‌ها در هر حوزه به‌صورت مستقل تأیید نشده است؛ بنابراین هیچ حوزه‌ای کامل معرفی نمی‌شود.",
  },
  stackNote: {
    en: "The project-specific stack is being confirmed before publication and is deliberately not listed yet.",
    fa: "پشته فناوری اختصاصی این پروژه پیش از انتشار در حال تأیید است و به‌همین‌دلیل هنوز فهرست نشده است.",
  },
  technologies: [],
  architecture: {
    title: {
      en: "Conceptual System Architecture",
      fa: "معماری مفهومی سیستم",
    },
    sequence: "Kernel → Nexus → Hermes → Task Runtime",
    areas: {
      en: [
        "Core Runtime",
        "Memory System",
        "Planner & Decision Components",
        "Agent Management",
        "Tools & Integrations",
        "Task Execution",
        "Model Gateway",
        "Policy & Approval",
        "User Interaction Interfaces",
      ],
      fa: [
        "هسته اجرا",
        "سیستم حافظه",
        "برنامه‌ریز و اجزای تصمیم‌گیری",
        "مدیریت عامل‌ها",
        "ابزارها و اتصال‌ها",
        "اجرای وظایف",
        "دروازه مدل",
        "سیاست‌ها و تأیید",
        "رابط‌های تعامل با کاربر",
      ],
    },
    caption: {
      en: "A conceptual model of how the areas relate. It is not a verified runtime diagram, and it does not imply that every area is implemented.",
      fa: "مدلی مفهومی از نحوه ارتباط این حوزه‌ها. این نمودار تأییدشده اجرا نیست و به‌معنای پیاده‌سازی همه حوزه‌ها هم نیست.",
    },
  },
  evidence: [
    {
      id: "azark-os-architecture",
      kind: "conceptual",
      visual: "architecture",
      title: {
        en: "Architecture areas, conceptually grouped",
        fa: "حوزه‌های معماری، با گروه‌بندی مفهومی",
      },
      caption: {
        en: "An illustration of the documented architecture areas — not a screenshot of the running system.",
        fa: "تصویری از حوزه‌های مستند معماری — نه تصویری از سیستم در حال اجرا.",
      },
    },
  ],
  links: [],
  editorial: {
    publicationStatus: "published",
    evidenceLevel: "owner-provided",
    ownerApprovedAt: "2026-11-30",
    lastReviewedAt: "2026-11-30",
    notes:
      "Summary and architecture areas come from the owner-supplied brief. Role scope and per-area maturity still need confirmation. Technology list withheld until verified.",
  },
};
