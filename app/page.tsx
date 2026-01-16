import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-4">
          <Badge variant="secondary">Stage 1: Scaffold + Preview</Badge>
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Build a Google Site with clarity, not guesswork.
          </h1>
          <p className="text-lg text-slate-600">
            We don’t programmatically create or publish modern Google Sites. Instead, we generate a preview, a
            structured Build Kit, and clear click-by-click instructions for you to publish manually.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/builder">Start Building</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/preview">Try Demo</Link>
            </Button>
          </div>
        </div>
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle>What you get</CardTitle>
            <CardDescription>Everything you need to assemble the site yourself.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-semibold">In-app preview</p>
              <p className="text-sm text-slate-600">Validate hierarchy and layout before you build.</p>
            </div>
            <Separator />
            <div>
              <p className="text-sm font-semibold">Build Kit JSON + Markdown</p>
              <p className="text-sm text-slate-600">Export copy blocks, imagery guidance, and layout notes.</p>
            </div>
            <Separator />
            <div>
              <p className="text-sm font-semibold">Manual publish checklist</p>
              <p className="text-sm text-slate-600">Follow click-by-click steps inside Google Sites.</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Preview-first",
            body: "See every section mapped to a clear Google Sites-friendly layout.",
          },
          {
            title: "No automation risk",
            body: "We never touch your Google account. You publish manually.",
          },
          {
            title: "Structured data",
            body: "Schemas keep briefs, concepts, and build steps consistent.",
          },
        ].map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">{item.body}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
