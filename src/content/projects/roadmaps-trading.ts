import type { Project } from "@/types/content";

export const roadmapsTrading: Project = {
  slug: "roadmaps-trading",
  order: 2,
  featured: false,
  status: "in-development",
  name: "RoadMaps Trading",
  category: {
    en: "FinTech · Algorithmic Trading · Trading Technology",
    fa: "فین‌تک · معاملات الگوریتمی · فناوری معاملاتی",
  },
  projectType: {
    en: "Digital Product & Trading Platform",
    fa: "محصول دیجیتال و پلتفرم معاملاتی",
  },
  summary: {
    en: "A trading technology project focused on structuring the journey from strategy ideas to historical evaluation and preparation for live execution.",
    fa: "یک پروژه فناوری معاملاتی با تمرکز بر ساختن مسیری منظم از ایده استراتژی تا ارزیابی تاریخی و آماده‌سازی برای اجرای واقعی.",
  },
  problem: {
    en: "Turning a trading idea into an algorithmic strategy, repeatable historical testing, and controlled execution can require substantial programming and technical infrastructure. Manual evaluation can also be time-consuming and error-prone.",
    fa: "تبدیل یک ایده معاملاتی به استراتژی الگوریتمی، آزمون تاریخی تکرارپذیر و اجرای کنترل‌شده می‌تواند به برنامه‌نویسی و زیرساخت فنی قابل‌توجهی نیاز داشته باشد. ارزیابی دستی نیز زمان‌بر و مستعد خطاست.",
  },
  approach: {
    en: "The platform is shaped around a single, inspectable path: define the strategy logic, build or configure it, test it against historical data, evaluate performance and risk, and only then prepare for execution.",
    fa: "پلتفرم حول یک مسیر واحد و قابل بررسی شکل گرفته است: تعریف منطق استراتژی، ساخت یا پیکربندی آن، آزمون روی داده‌های تاریخی، ارزیابی عملکرد و ریسک و تنها پس از آن آماده‌سازی برای اجرا.",
  },
  role: {
    en: "AZARK contributed to the technical direction and development of the platform’s software infrastructure. Ownership of specific backend, architecture, trading engine and integration work is still to be described according to confirmed team responsibilities.",
    fa: "AZARK در جهت‌دهی فنی و توسعه زیرساخت نرم‌افزاری پلتفرم مشارکت داشته است. مالکیت بخش‌های مشخص بک‌اند، معماری، موتور معاملاتی و اتصال‌ها هنوز باید بر اساس مسئولیت‌های تأییدشده تیم توصیف شود.",
  },
  challenges: {
    en: "Describing a team project accurately is harder than describing a solo one. It is tempting to imply that every workflow step is already integrated, and that implication is exactly what this page avoids.",
    fa: "توصیف دقیق یک پروژه تیمی سخت‌تر از یک پروژه فردی است. این وسوسه وجود دارد که القا شود همه مراحل جریان کار امروز یکپارچه شده‌اند؛ و همین است که این صفحه از آن پرهیز می‌کند.",
  },
  statusNote: {
    en: "In development. Live execution, profitability, strategy validation, and component completeness are not claimed anywhere on this site.",
    fa: "در حال توسعه. اجرای واقعی، سوددهی، اعتبارسنجی استراتژی و کامل‌بودن اجزا در هیچ بخشی از این وب‌سایت ادعا نمی‌شود.",
  },
  stackNote: {
    en: "The current integration of Python and MetaTrader 5 tooling is being verified before it is listed as an active stack.",
    fa: "یکپارچگی فعلی Python و MetaTrader 5 پیش از ثبت به‌عنوان پشته فعال در حال بررسی است.",
  },
  technologies: [],
  workflow: {
    title: {
      en: "Intended Workflow",
      fa: "جریان کاری مورد نظر",
    },
    steps: {
      en: [
        "Define the strategy logic",
        "Build or configure the strategy",
        "Test against historical data",
        "Evaluate performance and risk",
        "Prepare for live execution",
      ],
      fa: [
        "تعریف منطق استراتژی",
        "ساخت یا پیکربندی استراتژی",
        "آزمون روی داده‌های تاریخی",
        "ارزیابی عملکرد و ریسک",
        "آماده‌سازی برای اجرای واقعی",
      ],
    },
  },
  evidence: [
    {
      id: "roadmaps-trading-workflow",
      kind: "conceptual",
      visual: "workflow",
      title: {
        en: "Strategy-to-execution path",
        fa: "مسیر از استراتژی تا اجرا",
      },
      caption: {
        en: "An illustration of the documented workflow. It does not show a product interface or real trading data.",
        fa: "تصویری از جریان کار مستندشده. هیچ رابط محصول یا داده واقعی معاملاتی در آن نمایش داده نمی‌شود.",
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
      "No dashboard screenshots, no performance metrics and no live-execution claims. Team ownership wording awaits owner confirmation.",
  },
};
