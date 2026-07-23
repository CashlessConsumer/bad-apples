export interface Posting {
  role: string;
  unit?: string;
  period: string;
  notes?: string;
}

export interface SourceRef {
  title: string;
  url: string;
  type: "court_order" | "news_article" | "official_record" | "open_letter" | "rti_response" | "video" | "other";
  date?: string;
  publisher?: string;
}

export interface Allegation {
  id: string;
  type: string;
  date: string;
  summary: string;
  details?: string;
  classification: string;
  status: string;
  sources: SourceRef[];
}

export interface Officer {
  id: string;
  jurisdiction: string;
  name: string;
  rank: string;
  slug: string;
  badge?: string;
  batch?: number;
  cadre?: string;
  status: "active" | "suspended" | "retired" | "dismissed";
  service_record: {
    start_year?: number;
    end_year?: number;
    postings: Posting[];
  };
  allegations: Allegation[];
  media_coverage?: SourceRef[];
  last_updated: string;
  notes?: string;
}

export interface Jurisdiction {
  id: string;
  name: string;
  short_name: string;
  slug: string;
  country: string;
  state?: string;
  type: string;
  description: string;
  officer_count?: number;
  last_updated: string;
  sources?: Record<string, string>;
}
