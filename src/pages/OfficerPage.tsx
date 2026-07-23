import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Shield,
  ExternalLink,
  Calendar,
  MapPin,
  Briefcase,
  FileText,
  AlertTriangle,
  Scale,
  Gavel,
  Newspaper,
  BookOpen,
  User,
  Info,
} from "lucide-react";
import { getOfficer } from "@/lib/data";
import type { Officer } from "@/lib/types";

const ALLEGIATION_TYPE_LABELS: Record<string, string> = {
  custodial_violence: "Custodial Violence",
  illegal_detention: "Illegal Detention",
  abuse_of_authority: "Abuse of Authority",
  custodial_torture: "Custodial Torture",
  extrajudicial_action: "Extrajudicial Action",
  harassment: "Harassment",
  false_implication: "False Implication",
  evidence_tampering: "Evidence Tampering",
  assault: "Assault",
  murder: "Murder",
  sexual_assault: "Sexual Assault",
  corruption: "Corruption",
  dereliction_of_duty: "Dereliction of Duty",
  perjury: "Perjury",
  misconduct: "Misconduct",
};

const SOURCE_TYPE_ICONS: Record<string, typeof ExternalLink> = {
  court_order: Scale,
  news_article: Newspaper,
  official_record: FileText,
  open_letter: BookOpen,
  rti_response: FileText,
  video: User,
  other: Info,
};

const SOURCE_TYPE_LABELS: Record<string, string> = {
  court_order: "Court Order",
  news_article: "News Article",
  official_record: "Official Record",
  open_letter: "Open Letter",
  rti_response: "RTI Response",
  video: "Video",
  other: "Source",
};

const STATUS_COLORS: Record<string, string> = {
  active: "border-emerald-600/30 bg-emerald-950/15 text-emerald-400",
  suspended:
    "border-amber-600/30 bg-amber-950/15 text-amber-400",
  retired: "border-gray-600/20 bg-gray-800/10 text-gray-400",
  dismissed: "border-red-600/30 bg-red-950/15 text-red-400",
};

function SourceLink({ source }: { source: { title: string; url: string; type: string; date?: string; publisher?: string } }) {
  const Icon = SOURCE_TYPE_ICONS[source.type] || ExternalLink;
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start gap-2 rounded-md border border-border/40 bg-muted/30 px-3 py-2 text-xs transition-colors hover:border-destructive/20 hover:bg-destructive/[0.02]"
    >
      <Icon className="mt-0.5 size-3.5 shrink-0 text-destructive" />
      <div className="min-w-0">
        <p className="font-medium text-foreground group-hover:text-destructive transition-colors">
          {source.title}
        </p>
        <p className="mt-0.5 text-muted-foreground truncate">
          {source.publisher && <span>{source.publisher} · </span>}
          {source.date && <span>{source.date} · </span>}
          <span className="text-destructive/70">{SOURCE_TYPE_LABELS[source.type] || source.type}</span>
        </p>
      </div>
      <ExternalLink className="mt-0.5 size-3 shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
    </a>
  );
}

export default function OfficerPage() {
  const { slug, officerSlug } = useParams<{ slug: string; officerSlug: string }>();
  const [officer, setOfficer] = useState<Officer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug || !officerSlug) return;
    getOfficer(slug, officerSlug).then((o) => {
      setOfficer(o);
      setLoading(false);
    });
  }, [slug, officerSlug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="size-6 animate-spin rounded-full border-2 border-destructive border-t-transparent" />
      </div>
    );
  }

  if (!officer) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
        <Shield className="size-12 text-muted-foreground" />
        <p className="text-muted-foreground">Officer not found</p>
        <Link to="/" className="text-sm text-destructive hover:underline">
          Back to jurisdictions
        </Link>
      </div>
    );
  }

  const allegationCount = officer.allegations.length;
  const sourceCount = officer.allegations.reduce(
    (a, al) => a + al.sources.length,
    0
  );
  const mediaCount = officer.media_coverage?.length || 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/40 bg-card">
        <div className="mx-auto max-w-5xl px-4 py-4">
          <Link
            to={`/${slug}`}
            className="mb-3 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-3" /> Back to jurisdiction
          </Link>

          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold">{officer.name}</h1>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs capitalize ${STATUS_COLORS[officer.status] || "border-border text-muted-foreground"}`}
                >
                  {officer.status}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {officer.rank}
                {officer.cadre && <span> · {officer.cadre}</span>}
                {officer.batch && <span> · Batch {officer.batch}</span>}
                {officer.badge && <span> · {officer.badge}</span>}
              </p>
            </div>
            <div className="text-right text-xs text-muted-foreground">
              <p><strong className="text-foreground">{allegationCount}</strong> allegations</p>
              <p><strong className="text-foreground">{sourceCount}</strong> cited sources</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Sidebar - Service Record */}
          <div className="space-y-4 lg:col-span-1">
            {/* Service Record */}
            <div className="rounded-lg border border-border/60 bg-card p-4">
              <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Briefcase className="size-3" /> Service Record
              </h2>
              {officer.service_record.postings.length > 0 ? (
                <div className="space-y-2">
                  {officer.service_record.postings.map((p, i) => (
                    <div key={i} className="border-l-2 border-border pl-3">
                      <p className="text-sm font-medium">{p.role}</p>
                      <p className="text-xs text-muted-foreground">
                        {p.unit}
                      </p>
                      <p className="text-xs text-muted-foreground">{p.period}</p>
                      {p.notes && (
                        <p className="mt-0.5 text-[11px] italic text-muted-foreground">
                          {p.notes}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">
                  Service record not yet documented. Add postings to{" "}
                  <code className="rounded bg-muted px-1 py-0.5">
                    officers.json
                  </code>
                  .
                </p>
              )}
            </div>

            {/* Stats */}
            <div className="rounded-lg border border-border/60 bg-card p-4">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Summary
              </h2>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Allegations</span>
                  <span className="font-medium">{allegationCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cited sources</span>
                  <span className="font-medium">{sourceCount}</span>
                </div>
                {mediaCount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Media references</span>
                    <span className="font-medium">{mediaCount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last updated</span>
                  <span className="font-medium">{officer.last_updated}</span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {officer.notes && (
              <div className="rounded-lg border border-amber-700/30 bg-amber-950/10 p-3">
                <p className="flex items-start gap-2 text-xs leading-relaxed text-amber-300/80">
                  <Info className="mt-0.5 size-3.5 shrink-0" />
                  {officer.notes}
                </p>
              </div>
            )}
          </div>

          {/* Main - Allegations */}
          <div className="space-y-6 lg:col-span-2">
            <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              <AlertTriangle className="size-4 text-destructive" />
              Allegations & Incidents
            </h2>

            {officer.allegations.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border py-8 text-center text-sm text-muted-foreground">
                No allegations documented yet.
              </div>
            ) : (
              officer.allegations.map((allegation) => (
                <div
                  key={allegation.id}
                  className="rounded-lg border border-border/60 bg-card"
                >
                  {/* Allegation header */}
                  <div className="border-b border-border/40 px-4 py-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-destructive/20 bg-destructive/5 px-2 py-0.5 text-[11px] text-destructive">
                            {ALLEGIATION_TYPE_LABELS[allegation.type] ||
                              allegation.type.replace(/_/g, " ")}
                          </span>
                          <span className="rounded-full border border-amber-600/20 bg-amber-950/10 px-2 py-0.5 text-[11px] text-amber-400">
                            {allegation.classification}
                          </span>
                        </div>
                        {allegation.date && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="size-3" />
                            {allegation.date}
                          </p>
                        )}
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] capitalize ${
                          allegation.status === "documented"
                            ? "bg-blue-950/15 text-blue-400"
                            : allegation.status === "pending_investigation"
                              ? "bg-amber-950/15 text-amber-400"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {allegation.status.replace(/_/g, " ")}
                      </span>
                    </div>
                  </div>

                  {/* Allegation body */}
                  <div className="px-4 py-3">
                    <p className="text-sm leading-relaxed">
                      {allegation.summary}
                    </p>
                    {allegation.details && (
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {allegation.details}
                      </p>
                    )}

                    {/* Sources */}
                    <div className="mt-3 space-y-1.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Sources ({allegation.sources.length})
                      </p>
                      <div className="space-y-1.5">
                        {allegation.sources.map((s, i) => (
                          <SourceLink key={i} source={s} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Media Coverage */}
            {officer.media_coverage && officer.media_coverage.length > 0 && (
              <div>
                <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  <Newspaper className="size-4" />
                  Media Coverage
                </h2>
                <div className="space-y-1.5">
                  {officer.media_coverage.map((m, i) => (
                    <SourceLink key={i} source={m} />
                  ))}
                </div>
              </div>
            )}

            {/* Attribution */}
            <div className="rounded-lg border border-border/40 bg-muted/20 p-3 text-center text-[11px] text-muted-foreground">
              This dossier is based on publicly available records. If you have
              corrections or additional sources, edit the data in{" "}
              <code className="rounded bg-muted px-1 py-0.5">
                public/data/officers.json
              </code>{" "}
              and submit a pull request.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
