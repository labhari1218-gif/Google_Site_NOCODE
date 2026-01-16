import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ResultsPage() {
  return (
    <div className="space-y-6">
      <Badge variant="secondary">Exports Placeholder</Badge>
      <h1 className="text-3xl font-semibold">Results & Exports</h1>
      <p className="text-slate-600">
        Stage 1 does not generate exports yet. Stage 3 will include Build Kit JSON/MD, quality reports, and
        download links.
      </p>
      <Card>
        <CardHeader>
          <CardTitle>Planned exports</CardTitle>
          <CardDescription>Build kit and guidance, not automated publishing.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-slate-600">
          We will provide structured data plus click-by-click instructions so you can publish manually in Google
          Sites.
        </CardContent>
      </Card>
    </div>
  );
}
