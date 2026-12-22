// Projects page content, per language. Client work is anonymized by industry sector: never add client names.
// (K2 Play is named on purpose: it was Tiziano's employer, not a client under NDA.)
//
// REVIEW (Tiziano): agent-drafted, to review before going live:
// - the cagr-fund-pension description in both languages (drafted from the project README);
// - the personal-finance description in both languages (drafted from the project README);
// - the llm-wiki-claude-code description in both languages (drafted from the project README);
// - the francescaauriemma.it description in both languages (drafted from the live site; add the stack if wanted);
// - the stack of each client-work line (the CV gives stacks per role, not per sector);
// - every Italian string.
import type { Lang } from "../i18n/ui";

export interface PersonalProject {
  name: string;
  description: string;
  /** Omitted when the code is not public (e.g. a site built for someone else). */
  repo?: string;
  /** Omitted when the repo is the whole project (e.g. a set of prompts): then only the repo is linked. */
  url?: string;
  /** How the link to `url` is labelled: a demo of a personal tool, a live site, or the downloads of a desktop app. */
  urlKind?: "demo" | "site" | "download";
}

/** One anonymized client engagement: industry sector, Tiziano's role, stack. */
export interface ClientWork {
  sector: string;
  role: string;
  stack: string;
}

export interface ProjectsContent {
  personal: PersonalProject[];
  clientWork: ClientWork[];
}

const cagrFundPension = {
  name: "cagr-fund-pension",
  repo: "https://github.com/tizianocappai/cagr-fund-pension",
  url: "https://gennarofondopensione.vercel.app",
  urlKind: "demo",
} as const;

// A desktop app with no web demo: the link goes to its GitHub Releases, where the installers are.
const personalFinance = {
  name: "personal-finance",
  repo: "https://github.com/tizianocappai/personal-finance",
  url: "https://github.com/tizianocappai/personal-finance/releases/latest",
  urlKind: "download",
} as const;

// A set of prompts and a guide: the repo is the project, so there is no other link.
const llmWikiClaudeCode = {
  name: "llm-wiki-claude-code",
  repo: "https://github.com/tizianocappai/llm-wiki-claude-code",
} as const;

// Built by Tiziano for Francesca Auriemma, who is credited publicly in the site's footer.
// No repo link on purpose.
const francescaAuriemma = {
  name: "francescaauriemma.it",
  url: "https://www.francescaauriemma.it/",
  urlKind: "site",
} as const;

// Roles and stacks stay in English in both languages, like job titles and technology names.
const leadArchitecture = { role: "Lead frontend architecture", stack: "React, Angular, Vue.js, TypeScript" };
const enterpriseApps = { role: "Enterprise web apps", stack: "React, Angular, TypeScript" };
const angularUi = { role: "Angular UI", stack: "Angular, TypeScript" };

export const projects: Record<Lang, ProjectsContent> = {
  en: {
    personal: [
      {
        ...cagrFundPension,
        description:
          "A browser-only app for members of Italian pension funds (Fondo Cometa, Fondo Fonte): from the fund portal's transaction export it computes the real annual growth rate (XIRR), compares the fund with TFR net of tax, and runs a 10,000-path Monte Carlo simulation for retirement planning. No data leaves the browser. React, TypeScript, Vite, Recharts.",
      },
      {
        ...personalFinance,
        description:
          "A local-first desktop app for keeping personal accounts once a month: you record income and expenses, read the yearly summary and track net worth month by month. Data stays in a SQLite file on your computer: no account, no cloud, works offline. Tauri, Rust, SQLite, React, TypeScript.",
      },
      {
        ...llmWikiClaudeCode,
        description:
          "Ready-to-paste Claude Code prompts and a guide for adopting Andrej Karpathy's LLM Wiki pattern: instead of running RAG on every question, the agent builds and maintains a markdown wiki of interlinked pages over the project's sources. Covers setup, daily use (ingest, query, lint) and bootstrapping the wiki in a repo that already has code.",
      },
      {
        ...francescaAuriemma,
        description:
          "The professional website of Francesca Auriemma, a psychologist in Rome: a single page presenting her, her services, her approach and FAQs, with a call to book a first consultation. Designed and built end to end.",
      },
    ],
    clientWork: [
      { sector: "National security", ...leadArchitecture },
      { sector: "Luxury e-commerce", ...leadArchitecture },
      { sector: "Public sector", ...enterpriseApps },
      { sector: "Automotive", ...enterpriseApps },
      { sector: "Fashion", ...enterpriseApps },
      { sector: "Online betting, at K2 Play", ...angularUi },
    ],
  },
  // REVIEW (Tiziano): agent-drafted Italian copy.
  it: {
    personal: [
      {
        ...cagrFundPension,
        description:
          "Un'app che funziona interamente nel browser, per chi aderisce a un fondo pensione italiano (Fondo Cometa, Fondo Fonte): dall'export dei movimenti del portale del fondo calcola il rendimento annuo reale (XIRR), confronta il fondo con il TFR al netto delle tasse ed esegue una simulazione Monte Carlo su 10.000 scenari per pianificare la pensione. Nessun dato lascia il browser. React, TypeScript, Vite, Recharts.",
      },
      {
        ...personalFinance,
        description:
          "Un'app desktop per tenere da soli i conti personali, una volta al mese: registri entrate e uscite, leggi il riepilogo annuale e segui il patrimonio mese per mese. I dati restano in un file SQLite sul tuo computer: niente account, niente cloud, funziona offline. Tauri, Rust, SQLite, React, TypeScript.",
      },
      {
        ...llmWikiClaudeCode,
        description:
          "Prompt pronti da incollare in Claude Code e una guida per adottare il pattern LLM Wiki di Andrej Karpathy: invece di fare RAG a ogni domanda, l'agente costruisce e mantiene un wiki in markdown di pagine collegate tra loro, a partire dalle fonti del progetto. Copre il setup, l'uso quotidiano (ingest, query, lint) e l'avvio del wiki in un repo che ha già del codice.",
      },
      {
        ...francescaAuriemma,
        description:
          "Il sito professionale di Francesca Auriemma, psicologa a Roma: una pagina unica che presenta chi è, i servizi, l'approccio e le domande frequenti, con l'invito a prenotare un primo colloquio. Progettato e realizzato da zero.",
      },
    ],
    clientWork: [
      { sector: "Sicurezza nazionale", ...leadArchitecture },
      { sector: "E-commerce di lusso", ...leadArchitecture },
      { sector: "Pubblica amministrazione", ...enterpriseApps },
      { sector: "Automotive", ...enterpriseApps },
      { sector: "Moda", ...enterpriseApps },
      { sector: "Scommesse online, presso K2 Play", ...angularUi },
    ],
  },
};
