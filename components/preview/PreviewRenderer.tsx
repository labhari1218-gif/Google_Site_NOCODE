"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Section, SitePlan } from "@/lib/schema";
import { cn } from "@/lib/utils";

const themeClasses: Record<SitePlan["global"]["themeHint"], string> = {
  light: "bg-white text-slate-900",
  dark: "bg-slate-900 text-slate-100",
  neutral: "bg-slate-100 text-slate-900",
};

type PreviewRendererProps = {
  sitePlan: SitePlan;
  pageId: string;
  device: "desktop" | "mobile";
};

function findImageUrl(sitePlan: SitePlan, imageId?: string) {
  if (!imageId) return null;
  return sitePlan.assets.images.find((image) => image.id === imageId) ?? null;
}

function MissingImageBadge() {
  return (
    <Badge variant="secondary" className="mt-2">
      Missing image
    </Badge>
  );
}

function HeroSection({ section, sitePlan }: { section: Extract<Section, { type: "hero" }>; sitePlan: SitePlan }) {
  const image = findImageUrl(sitePlan, section.backgroundImageId);
  const hasImage = Boolean(image?.url);

  return (
    <section className="rounded-2xl border bg-gradient-to-br from-slate-900/5 via-white to-slate-50 p-10">
      <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold text-slate-500">Hero</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{section.headline}</h2>
          <p className="mt-3 text-base text-slate-600">{section.subhead}</p>
          <div className="mt-6 inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
            {section.ctaLabel}
          </div>
        </div>
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
          {hasImage ? (
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase text-slate-400">Background image</p>
              <img
                src={image?.url}
                alt={image?.alt ?? "Hero background"}
                className="h-40 w-full rounded-lg object-cover"
              />
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p>Hero background placeholder</p>
              <MissingImageBadge />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function TwoColumnSection({
  section,
  sitePlan,
}: {
  section: Extract<Section, { type: "twoColumn" }>;
  sitePlan: SitePlan;
}) {
  const image = findImageUrl(sitePlan, section.imageId);
  const hasImage = Boolean(image?.url);

  return (
    <section className="grid gap-6 rounded-2xl border bg-white p-8 md:grid-cols-2">
      <div>
        <p className="text-xs font-semibold uppercase text-slate-400">Left column</p>
        <h3 className="mt-2 text-xl font-semibold">{section.left.title}</h3>
        <p className="mt-2 text-sm text-slate-600">{section.left.body}</p>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase text-slate-400">Right column</p>
        <h3 className="mt-2 text-xl font-semibold">{section.right.title}</h3>
        <p className="mt-2 text-sm text-slate-600">{section.right.body}</p>
        <div className="mt-4 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-center text-sm text-slate-500">
          {hasImage ? (
            <img
              src={image?.url}
              alt={image?.alt ?? "Two column"}
              className="h-32 w-full rounded-md object-cover"
            />
          ) : (
            <>
              <p>Optional supporting image</p>
              {section.imageId ? <MissingImageBadge /> : null}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function CardsSection({ section }: { section: Extract<Section, { type: "cards" }> }) {
  return (
    <section className="rounded-2xl border bg-white p-8">
      <h3 className="text-xl font-semibold">{section.title}</h3>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {section.items.map((item, index) => (
          <Card key={`${item.title}-${index}`} className="p-4">
            <p className="text-xs font-semibold uppercase text-slate-400">Card</p>
            <h4 className="mt-2 text-base font-semibold">{item.title}</h4>
            <p className="mt-2 text-sm text-slate-600">{item.body}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

function FAQSection({ section }: { section: Extract<Section, { type: "faq" }> }) {
  return (
    <section className="rounded-2xl border bg-white p-8">
      <h3 className="text-xl font-semibold">{section.title}</h3>
      <div className="mt-4 space-y-4">
        {section.items.map((item, index) => (
          <div key={`${item.q}-${index}`} className="rounded-lg border border-slate-200 p-4">
            <p className="text-sm font-semibold">{item.q}</p>
            <p className="mt-2 text-sm text-slate-600">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FooterSection({ section }: { section: Extract<Section, { type: "footer" }> }) {
  return (
    <section className="rounded-2xl border bg-slate-900 px-8 py-10 text-slate-100">
      <div className="grid gap-6 md:grid-cols-3">
        {section.columns.map((column, index) => (
          <div key={`${column.title}-${index}`}>
            <p className="text-sm font-semibold uppercase text-slate-400">{column.title}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {column.links.map((link) => (
                <li key={link.label} className="text-slate-200">
                  {link.label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {section.fineprint ? <p className="mt-6 text-xs text-slate-400">{section.fineprint}</p> : null}
    </section>
  );
}

function EmbedSection({ section }: { section: Extract<Section, { type: "embed" }> }) {
  return (
    <section className="rounded-2xl border bg-white p-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-400">Embed</p>
          <h3 className="mt-2 text-lg font-semibold">{section.title ?? "Embedded content"}</h3>
        </div>
        <Badge variant="outline">{section.provider}</Badge>
      </div>
      <div className="mt-4 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
        <p>Embed URL: {section.url}</p>
      </div>
    </section>
  );
}

function renderSection(section: Section, sitePlan: SitePlan) {
  switch (section.type) {
    case "hero":
      return <HeroSection key={section.id} section={section} sitePlan={sitePlan} />;
    case "twoColumn":
      return <TwoColumnSection key={section.id} section={section} sitePlan={sitePlan} />;
    case "cards":
      return <CardsSection key={section.id} section={section} />;
    case "faq":
      return <FAQSection key={section.id} section={section} />;
    case "footer":
      return <FooterSection key={section.id} section={section} />;
    case "embed":
      return <EmbedSection key={section.id} section={section} />;
    default:
      return null;
  }
}

export function PreviewRenderer({ sitePlan, pageId, device }: PreviewRendererProps) {
  const page = sitePlan.pages.find((item) => item.id === pageId) ?? sitePlan.pages[0];

  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 p-6",
        themeClasses[sitePlan.global.themeHint],
        device === "mobile" ? "max-w-sm" : "w-full"
      )}
    >
      <header className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-400">Preview</p>
          <h2 className="text-2xl font-semibold">{page.title}</h2>
        </div>
        <Badge variant="outline">{device}</Badge>
      </header>
      <div className="space-y-6">
        {page.sections.map((section) => renderSection(section, sitePlan))}
      </div>
    </div>
  );
}
