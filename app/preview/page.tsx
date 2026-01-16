"use client";

import { useMemo, useState } from "react";

import { PreviewRenderer } from "@/components/preview/PreviewRenderer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { seedSitePlan } from "@/lib/seed";

export default function PreviewPage() {
  const [pageId, setPageId] = useState(seedSitePlan.pages[0].id);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  const pageOptions = useMemo(
    () => seedSitePlan.pages.map((page) => ({ id: page.id, title: page.title })),
    []
  );

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <Badge variant="secondary">Preview (Seed SitePlan)</Badge>
        <h1 className="text-3xl font-semibold">Preview Renderer</h1>
        <p className="text-slate-600">
          This preview is generated from a static seed SitePlan. No LLM or Google Sites API is used.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Preview controls</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase text-slate-400">Page</p>
            <Tabs value={pageId} onValueChange={(value) => setPageId(value)}>
              <TabsList>
                {pageOptions.map((page) => (
                  <TabsTrigger key={page.id} value={page.id}>
                    {page.title}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase text-slate-400">Device</p>
            <Tabs value={device} onValueChange={(value) => setDevice(value as "desktop" | "mobile")}>
              <TabsList>
                <TabsTrigger value="desktop">Desktop</TabsTrigger>
                <TabsTrigger value="mobile">Mobile</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardContent>
      </Card>

      <PreviewRenderer sitePlan={seedSitePlan} pageId={pageId} device={device} />
    </div>
  );
}
