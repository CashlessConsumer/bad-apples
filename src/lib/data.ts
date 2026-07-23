import type { Jurisdiction, Officer } from "./types";

const DATA_URL = "/data";

let jurisdictionsCache: Jurisdiction[] | null = null;
let officersCache: Officer[] | null = null;

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Failed to load ${path}`);
  return res.json();
}

export async function getJurisdictions(): Promise<Jurisdiction[]> {
  if (!jurisdictionsCache) {
    jurisdictionsCache = await fetchJson<Jurisdiction[]>(
      `${DATA_URL}/jurisdictions.json`
    );
  }
  return jurisdictionsCache;
}

export async function getJurisdiction(
  slug: string
): Promise<Jurisdiction | null> {
  const all = await getJurisdictions();
  return all.find((j) => j.slug === slug) || null;
}

export async function getOfficers(): Promise<Officer[]> {
  if (!officersCache) {
    officersCache = await fetchJson<Officer[]>(`${DATA_URL}/officers.json`);
  }
  return officersCache;
}

export async function getOfficersByJurisdiction(
  slug: string
): Promise<Officer[]> {
  const all = await getOfficers();
  return all.filter((o) => o.jurisdiction === slug);
}

export async function getOfficer(
  jurisdictionSlug: string,
  officerSlug: string
): Promise<Officer | null> {
  const all = await getOfficers();
  return (
    all.find(
      (o) => o.jurisdiction === jurisdictionSlug && o.slug === officerSlug
    ) || null
  );
}

export async function getOfficerCountMap(): Promise<Record<string, number>> {
  const all = await getOfficers();
  const counts: Record<string, number> = {};
  for (const o of all) {
    counts[o.jurisdiction] = (counts[o.jurisdiction] || 0) + 1;
  }
  return counts;
}
