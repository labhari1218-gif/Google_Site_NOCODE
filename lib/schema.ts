import { z } from "zod";

export const SiteTypeEnum = z.enum([
  "portfolio",
  "business",
  "nonprofit",
  "event",
  "education",
  "community",
]);

export const GoalEnum = z.enum([
  "generate-leads",
  "showcase-work",
  "sell-service",
  "grow-community",
  "inform",
]);

export const ToneEnum = z.enum([
  "professional",
  "friendly",
  "bold",
  "minimal",
  "playful",
]);

export const PageIdEnum = z.enum([
  "Home",
  "About",
  "Services",
  "Pricing",
  "Contact",
  "FAQ",
  "Blog",
]);

export const StructuredIntakeSchema = z.object({
  siteType: SiteTypeEnum.default("business"),
  goal: GoalEnum.default("generate-leads"),
  audience: z.string().min(1, "Audience is required"),
  vibeKeywords: z.array(z.string()).max(5).default([]),
  brandName: z.string().min(1, "Brand name is required"),
  tagline: z.string().optional(),
  colors: z
    .object({
      primary: z.string().optional(),
      accent: z.string().optional(),
      neutral: z.string().optional(),
    })
    .optional(),
  pages: z.array(PageIdEnum).min(1).default(["Home"]),
  primaryCTA: z.string().min(1, "Primary CTA is required"),
  tone: ToneEnum.default("professional"),
  inspirationLinks: z.array(z.string().url()).optional(),
});

export const ConceptOptionSchema = z.object({
  id: z.string(),
  name: z.string(),
  summary: z.string(),
  palette: z.object({
    primary: z.string(),
    accent: z.string(),
    neutrals: z.array(z.string()).min(1),
  }),
  homepageSections: z.enum([
    "hero",
    "proof",
    "features",
    "about",
    "faq",
    "cta",
    "footer",
  ]).array(),
  heroSample: z.object({
    headline: z.string(),
    subhead: z.string(),
    ctaLabel: z.string(),
  }),
  imageGuidance: z.array(z.string()).default([]),
  buildComplexity: z.enum(["Low", "Medium"]),
});

const NavItemSchema = z.object({
  pageId: PageIdEnum,
  label: z.string(),
});

const ImageAssetSchema = z.object({
  id: z.string(),
  role: z.string(),
  url: z.string().url().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  alt: z.string().optional(),
});

export const HeroSectionSchema = z.object({
  type: z.literal("hero"),
  id: z.string(),
  headline: z.string(),
  subhead: z.string(),
  ctaLabel: z.string(),
  ctaHref: z.string().optional(),
  backgroundImageId: z.string().optional(),
});

export const TwoColumnSectionSchema = z.object({
  type: z.literal("twoColumn"),
  id: z.string(),
  left: z.object({
    title: z.string(),
    body: z.string(),
  }),
  right: z.object({
    title: z.string(),
    body: z.string(),
  }),
  imageId: z.string().optional(),
});

export const CardsSectionSchema = z.object({
  type: z.literal("cards"),
  id: z.string(),
  title: z.string(),
  items: z
    .array(
      z.object({
        title: z.string(),
        body: z.string(),
        icon: z.string().optional(),
      })
    )
    .min(1),
});

export const FAQSectionSchema = z.object({
  type: z.literal("faq"),
  id: z.string(),
  title: z.string(),
  items: z
    .array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    )
    .min(1),
});

export const FooterSectionSchema = z.object({
  type: z.literal("footer"),
  id: z.string(),
  columns: z.array(
    z.object({
      title: z.string(),
      links: z.array(
        z.object({
          label: z.string(),
          href: z.string(),
        })
      ),
    })
  ),
  fineprint: z.string().optional(),
});

export const EmbedSectionSchema = z.object({
  type: z.literal("embed"),
  id: z.string(),
  title: z.string().optional(),
  provider: z.enum(["forms", "youtube", "maps", "calendar", "generic"]),
  url: z.string().url(),
});

export const SectionSchema = z.discriminatedUnion("type", [
  HeroSectionSchema,
  TwoColumnSectionSchema,
  CardsSectionSchema,
  FAQSectionSchema,
  FooterSectionSchema,
  EmbedSectionSchema,
]);

const PageSchema = z.object({
  id: PageIdEnum,
  title: z.string(),
  sections: z.array(SectionSchema).default([]),
});

export const SitePlanSchema = z.object({
  version: z.literal("v1"),
  global: z.object({
    brand: z.object({
      name: z.string(),
      tagline: z.string().optional(),
      palette: z.object({
        primary: z.string(),
        accent: z.string(),
        neutrals: z.array(z.string()).default([]),
      }),
      logoRef: z.string().optional(),
    }),
    nav: z.object({
      items: z.array(NavItemSchema),
      style: z.enum(["top", "side"]).default("top"),
    }),
    themeHint: z.enum(["light", "dark", "neutral"]).default("light"),
  }),
  assets: z.object({
    images: z.array(ImageAssetSchema).default([]),
    logo: z
      .object({
        url: z.string().url().optional(),
        alt: z.string().optional(),
      })
      .optional(),
  }),
  pages: z.array(PageSchema).min(1),
});

export const BuildStepSchema = z.object({
  id: z.string(),
  group: z.string(),
  pageId: PageIdEnum.optional(),
  sectionId: z.string().optional(),
  title: z.string(),
  actionPath: z.string(),
  instructions: z.array(z.string()).min(1),
  expectedOutcome: z.string(),
  commonMistakes: z.array(z.string()).optional(),
  dependsOn: z.array(z.string()).optional(),
});

export const BuildStepsSchema = z.object({
  steps: z.array(BuildStepSchema).default([]),
});

export const QualityReportSchema = z.object({
  score: z.number().min(0).max(100),
  issues: z
    .array(
      z.object({
        id: z.string(),
        severity: z.enum(["low", "med", "high"]),
        message: z.string(),
        pageId: PageIdEnum.optional(),
        sectionId: z.string().optional(),
        suggestion: z.string().optional(),
      })
    )
    .default([]),
});

export type StructuredIntake = z.infer<typeof StructuredIntakeSchema>;
export type ConceptOption = z.infer<typeof ConceptOptionSchema>;
export type SitePlan = z.infer<typeof SitePlanSchema>;
export type Section = z.infer<typeof SectionSchema>;
export type BuildStep = z.infer<typeof BuildStepSchema>;
export type BuildSteps = z.infer<typeof BuildStepsSchema>;
export type QualityReport = z.infer<typeof QualityReportSchema>;
