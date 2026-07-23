import { useEffect, useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Search,
  Shield,
  AlertTriangle,
  FileText,
  ExternalLink,
  Calendar,
  ChevronRight,
  Scale,
} from "lucide-react";
import { getJurisdiction, getOfficersByJurisdiction } from "@/lib/data";
import type { Jurisdiction, Officer } from "@/lib/types";

const STATUS_COLORS: Record<string, string> = {
  active: "text-emerald-500",
  suspended: "text-amber-500",
  retired: "text-muted-foreground",
  dismissed: "text-destructive",
};

const ALLEGIATION_TYPE_LABELS: Record<string, string> = {
  custodial_violence: "Custodial Violence",
  illegal_detention: "Illegal Detention",
  abuse_of_authority: "Abuse of Authority",
  custodial_torture: "Custodial Torture",
  extrajudicial_action: "Extrajudicial Action",
  harassment: "Harassment",
  false_implication: "False Implication",
  evidence_tampering: "Evidence Tampering",
};

function AllegationBadge({ type }: { type: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-destructive/20 bg-destructive/5 px-2 py-0.5 text-[11px] text-destructive">
      {ALLEGIATION_TYPE_LABELS[type] || type.replace(/_/g, " ")}
    </span>
  );
}

export default function JurisdictionPage() {
  const { slug } = useParams<{ slug: string }>();
  const [jurisdiction, setJurisdiction] = useState<Jurisdiction | null>(null);
  const [officers, setOfficers] = useState<Officer[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    Promise.all([getJurisdiction(slug), getOfficersByJurisdiction(slug)]).then(
      ([jurs, offs]) => {
        setJurisdiction(jurs);
        setOfficers(offs);
        setLoading(false);
      }
    );
  }, [slug]);

  const filtered = useMemo(
    () =>
      officers.filter(
        (o) =>
          o.name.toLowerCase().includes(search.toLowerCase()) ||
          o.rank.toLowerCase().includes(search.toLowerCase()) ||
          (o.badge && o.badge.includes(search)) ||
          o.allegations.some((a) =>
            a.summary.toLowerCase().includes(search.toLowerCase())
          )
      ),
    [officers, search]
  );

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="size-6 animate-spin rounded-full border-2 border-destructive border-t-transparent" />
      </div>
    );
  }

  if (!jurisdiction) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
        <Shield className="size-12 text-muted-foreground" />
        <p className="text-muted-foreground">Jurisdiction not found</p>
        <Link
          to="/"
          className="text-sm text-destructive hover:underline"
        >
          Back to jurisdictions
        </Link>
      </div>
    );
  }

  const totalAllegations = officers.reduce(
    (a, o) => a + o.allegations.length,
    0
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/40 bg-card">
        <div className="mx-auto max-w-5xl px-4 py-4">
          <Link
            to="/"
            className="mb-3 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-3" /> All jurisdictions
          </Link>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold">{jurisdiction.name}</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {jurisdiction.state}, {jurisdiction.country}
              </p>
            </div>
            <div className="text-right text-xs text-muted-foreground">
              <p>
                <strong className="text-foreground">{officers.length}</strong>{" "}
                officers
              </p>
              <p>
                <strong className="text-foreground">
                  {totalAllegations}
                </strong>{" "}
                allegations
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-6">
        {/* Description */}
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
          {jurisdiction.description}
        </p>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name, rank, badge, or allegation..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-destructive/30 focus:outline-none focus:ring-1 focus:ring-destructive/20"
          />
        </div>

        {/* Officer list */}
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border py-12 text-center text-sm text-muted-foreground">
            {search
              ? "No officers match your search."
              : "No officers documented in this jurisdiction yet."}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((officer) => (
              <Link
                key={officer.id}
                to={`/${jurisdiction.slug}/${officer.slug}`}
                className="block rounded-lg border border-border/60 bg-card p-4 transition-all hover:border-destructive/30 hover:bg-destructive/[0.02]"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{officer.name}</h3>
                      <span
                        className={`text-xs capitalize ${STATUS_COLORS[officer.status] || "text-muted-foreground"}`}
                      >
                        {officer.status}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {officer.rank}
                      {officer.badge && <span> &middot; {officer.badge}</span>}
                      {officer.batch && (
                        <span> &middot; Batch {officer.batch}</span>
                      )}
                    </p>
                  </div>
                  <ChevronRight className="mt-1 size-4 text-muted-foreground" />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {officer.allegations.slice(0, 3).map((a) => (
                    <AllegationBadge key={a.id} type={a.type} />
                  ))}
                  {officer.allegations.length > 3 && (
                    <span className="text-[11px] text-muted-foreground">
                      +{officer.allegations.length - 3} more
                    </span>
                  )}
                </div>
                <div className="mt-2 flex items-center gap-3 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="size-3" />
                    Updated {officer.last_updated}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FileText className="size-3" />
                    {officer.allegations.length} allegations
                  </span>
                  {officer.media_coverage && (
                    <span className="inline-flex items-center gap-1">
                      <ExternalLink className="size-3" />
                      {officer.media_coverage.length} media references
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
