import type { BuildSteps, SitePlan } from "@/lib/schema";

export const seedSitePlan: SitePlan = {
  version: "v1",
  global: {
    brand: {
      name: "Nimbus Creative Studio",
      tagline: "Designing calm, confident digital moments.",
      palette: {
        primary: "#1E3A8A",
        accent: "#F97316",
        neutrals: ["#0F172A", "#E2E8F0", "#F8FAFC"],
      },
      logoRef: "logo-main",
    },
    nav: {
      items: [
        { pageId: "Home", label: "Home" },
        { pageId: "About", label: "About" },
        { pageId: "Contact", label: "Contact" },
      ],
      style: "top",
    },
    themeHint: "light",
  },
  assets: {
    images: [
      {
        id: "hero-image",
        role: "Hero background",
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
        alt: "Soft sunrise over mountains",
      },
      {
        id: "team-photo",
        role: "Studio team",
        alt: "Team collaborating around a table",
      },
    ],
    logo: {
      alt: "Nimbus Creative Studio",
    },
  },
  pages: [
    {
      id: "Home",
      title: "Home",
      sections: [
        {
          type: "hero",
          id: "home-hero",
          headline: "Launch a Google Site that feels custom, calm, and clear.",
          subhead:
            "We map your story into a structured build kit so you can assemble it confidently in Google Sites.",
          ctaLabel: "Book a discovery call",
          ctaHref: "#contact",
          backgroundImageId: "hero-image",
        },
        {
          type: "cards",
          id: "home-cards",
          title: "What we deliver",
          items: [
            {
              title: "Preview-first layout",
              body: "See each section rendered before you build it in Google Sites.",
            },
            {
              title: "Build Kit JSON + markdown",
              body: "Export copy blocks, image guidance, and layout notes.",
            },
            {
              title: "Click-by-click guidance",
              body: "Follow a step-by-step checklist to publish manually.",
            },
          ],
        },
        {
          type: "twoColumn",
          id: "home-two-col",
          left: {
            title: "Human-led publishing",
            body: "We never create or publish a Google Site for you. You stay in control and build the site with precise instructions.",
          },
          right: {
            title: "Built for clarity",
            body: "Use the preview to validate hierarchy, imagery, and CTA placement before the final build.",
          },
        },
        {
          type: "faq",
          id: "home-faq",
          title: "FAQs",
          items: [
            {
              q: "Do you connect to the Google Sites API?",
              a: "No. We provide guidance, previews, and assets only.",
            },
            {
              q: "Can I edit the generated copy?",
              a: "Absolutely. Everything is editable before you paste it into Google Sites.",
            },
          ],
        },
        {
          type: "footer",
          id: "home-footer",
          columns: [
            {
              title: "Build",
              links: [
                { label: "Start Building", href: "/builder" },
                { label: "Preview", href: "/preview" },
              ],
            },
            {
              title: "Resources",
              links: [
                { label: "Results", href: "/results" },
                { label: "Interactive Build", href: "/build" },
              ],
            },
          ],
          fineprint: "No automated publishing. You build the final Google Site.",
        },
      ],
    },
    {
      id: "About",
      title: "About",
      sections: [
        {
          type: "twoColumn",
          id: "about-story",
          left: {
            title: "Designed for clarity",
            body: "We specialize in structured, readable layouts that are easy to recreate in Google Sites.",
          },
          right: {
            title: "A build kit for humans",
            body: "Our exports break down layout, copy, and imagery so you can build with confidence.",
          },
          imageId: "team-photo",
        },
        {
          type: "cards",
          id: "about-values",
          title: "Values",
          items: [
            {
              title: "Transparency",
              body: "You always know what to do next in the build checklist.",
            },
            {
              title: "Structure",
              body: "We keep layouts modular and friendly for Google Sites.",
            },
          ],
        },
      ],
    },
    {
      id: "Contact",
      title: "Contact",
      sections: [
        {
          type: "embed",
          id: "contact-form",
          title: "Contact form",
          provider: "forms",
          url: "https://docs.google.com/forms",
        },
        {
          type: "footer",
          id: "contact-footer",
          columns: [
            {
              title: "Email",
              links: [{ label: "hello@nimbus.studio", href: "mailto:hello@nimbus.studio" }],
            },
            {
              title: "Social",
              links: [
                { label: "LinkedIn", href: "https://linkedin.com" },
                { label: "Instagram", href: "https://instagram.com" },
              ],
            },
          ],
          fineprint: "We reply within two business days.",
        },
      ],
    },
  ],
};

export const seedBuildSteps: BuildSteps = {
  steps: [
    {
      id: "setup-site",
      group: "Setup",
      title: "Create a new Google Site",
      actionPath: "Google Sites → Blank site",
      instructions: [
        "Open Google Sites in your browser.",
        "Choose the blank template to start.",
      ],
      expectedOutcome: "A new, untitled Google Site is open in edit mode.",
    },
    {
      id: "apply-theme",
      group: "Theme",
      title: "Apply the recommended theme",
      actionPath: "Themes → Simple",
      instructions: [
        "Open the Themes panel.",
        "Select the Simple theme to match the neutral layout.",
      ],
      expectedOutcome: "The site uses a clean, light theme ready for customization.",
      dependsOn: ["setup-site"],
    },
    {
      id: "build-home-hero",
      group: "Home",
      pageId: "Home",
      sectionId: "home-hero",
      title: "Build the hero section",
      actionPath: "Insert → Banner",
      instructions: [
        "Insert a banner section at the top of the Home page.",
        "Paste the hero headline, subhead, and CTA label from the Build Kit.",
        "Add the hero background image if you have it available.",
      ],
      expectedOutcome: "Home page hero matches the preview layout.",
      dependsOn: ["apply-theme"],
    },
  ],
};
