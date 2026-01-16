import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function BuildPage() {
  return (
    <div className="space-y-6">
      <Badge variant="secondary">Interactive Build Mode Placeholder</Badge>
      <h1 className="text-3xl font-semibold">Interactive Build Mode</h1>
      <p className="text-slate-600">
        Stage 4 will add a guided build checklist with progress tracking, notes, and section highlighting.
      </p>
      <Card>
        <CardHeader>
          <CardTitle>Coming soon</CardTitle>
          <CardDescription>Preview left, checklist right, progress + notes.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-slate-600">
          You will still publish manually in Google Sites using our step-by-step guidance.
        </CardContent>
      </Card>
    </div>
  );
}
