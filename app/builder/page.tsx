import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function BuilderPage() {
  return (
    <div className="space-y-6">
      <Badge variant="secondary">Wizard Placeholder</Badge>
      <h1 className="text-3xl font-semibold">Builder Wizard</h1>
      <p className="text-slate-600">
        Stage 1 includes the scaffold only. The wizard flow (intake → concepts → assets) arrives in Stage 2.
      </p>
      <Card>
        <CardHeader>
          <CardTitle>What will live here</CardTitle>
          <CardDescription>Structured intake, concept selection, and asset collection.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-slate-600">
          We will never programmatically create or publish a Google Site. This builder collects your inputs and
          generates a preview, a Build Kit JSON/MD, and human-readable instructions.
        </CardContent>
      </Card>
    </div>
  );
}
