import type { Metadata } from "next";
import Link from "next/link";

import "./globals.css";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Google Sites No-Code Builder",
  description: "Preview, plan, and manually build a Google Site with confidence.",
};

const navItems = [
  { href: "/builder", label: "Builder" },
  { href: "/preview", label: "Preview" },
  { href: "/results", label: "Results" },
  { href: "/build", label: "Build" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-slate-50">
          <header className="border-b border-slate-200 bg-white">
            <div className="container-shell flex h-16 items-center justify-between">
              <Link href="/" className="text-base font-semibold text-slate-900">
                Google Sites No-Code Builder
              </Link>
              <nav className="hidden items-center gap-3 md:flex">
                {navItems.map((item) => (
                  <Button key={item.href} variant="ghost" asChild>
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                ))}
              </nav>
            </div>
          </header>
          <Separator />
          <main className="container-shell section-padding">{children}</main>
          <footer className="border-t border-slate-200 bg-white">
            <div className="container-shell flex flex-col gap-2 py-6 text-sm text-slate-500">
              <p>
                We do not programmatically create or publish modern Google Sites. This product generates previews,
                build kits, and click-by-click guidance only.
              </p>
              <p>Google Sites is a trademark of Google LLC.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
