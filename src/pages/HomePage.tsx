import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Shield,
  AlertTriangle,
  ChevronRight,
  GitBranch,
} from "lucide-react";
import { getJurisdictions, getOfficerCountMap } from "@/lib/data";
import type { Jurisdiction } from "@/lib/types";

export default function HomePage() {
  const [jurisdictions, setJurisdictions] = useState<Jurisdiction[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getJurisdictions(), getOfficerCountMap()]).then(
      ([jurs, cnts]) => {
        setJurisdictions(jurs);
        setCounts(cnts);
        setLoading(false);
      }
    );
  }, []);

  const totalOfficers = Object.values(counts).reduce((a, b) => a + b, 0);
  const totalJurisdictions = jurisdictions.length;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="border-b border-border/40 bg-card">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-4 pt-8 pb-12 text-center">
          <Shield className="mb-4 size-10 text-destructive" />
          <p className="mb-2 max-w-xl text-sm text-muted-foreground leading-relaxed">
            A searchable, source-anchored public record of police officers with
            documented misconduct, abuse of authority, and related incidents.
            Every entry cites public records &mdash; court orders, news reports,
            RTI responses, official documents.
          </p>
          <div className="mt-6 flex items-center gap-6 text-xs text-muted-foreground">
            <span>
              <strong className="text-foreground">
                {totalJurisdictions}
              </strong>{" "}
              jurisdictions
            </span>
            <span>
              <strong className="text-foreground">{totalOfficers}</strong>{" "}
              documented officers
            </span>
            <a
              href="https://github.com/srikanthlogic"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <GitBranch className="size-3" /> Source
            </a>
          </div>
        </div>
      </header>

      {/* Attribution */}
      <div className="mx-auto max-w-5xl px-4 pt-6">
        <div className="mb-6 rounded-lg border border-amber-700/30 bg-amber-950/15 px-4 py-3 text-xs leading-relaxed text-amber-300/80">
          <strong className="text-amber-200/90">
            Inspired by Aaron Swartz's Bad Apples project.
          </strong>{" "}
          Public records are useless if buried in PDFs on obscure government
          sites. This aggregates them in a searchable, verifiable format. No
          claims are made beyond what the cited sources support. If a source has
          errors, correct the source.
        </div>

        {/* Jurisdictions */}
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Jurisdictions
        </h2>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="size-6 animate-spin rounded-full border-2 border-destructive border-t-transparent" />
          </div>
        ) : jurisdictions.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border py-12 text-center text-sm text-muted-foreground">
            No jurisdictions loaded yet. Add one to{" "}
            <code className="rounded bg-muted px-1 py-0.5">
              public/data/jurisdictions.json
            </code>{" "}
            and officers to{" "}
            <code className="rounded bg-muted px-1 py-0.5">
              public/data/officers.json
            </code>
            .
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {jurisdictions.map((j) => (
              <Link
                key={j.id}
                to={`/${j.slug}`}
                className="group rounded-lg border border-border/60 bg-card p-4 transition-all hover:border-destructive/30 hover:bg-destructive/[0.02]"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold group-hover:text-destructive transition-colors">
                      {j.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {j.state || j.country}
                    </p>
                  </div>
                  <ChevronRight className="mt-0.5 size-4 text-muted-foreground group-hover:text-destructive transition-colors" />
                </div>
                <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <AlertTriangle className="size-3" />
                    {counts[j.slug] || 0} officers
                  </span>
                  <span>Updated {j.last_updated}</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 border-t border-border/40 py-6 text-center text-xs text-muted-foreground">
          Bad Apples · Making public records publicly useful.
          <br />
          Data comes from publicly available sources. Verify before citing.
        </footer>
      </div>
    </div>
  );
}
