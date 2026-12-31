import { useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Briefcase,
  CalendarClock,
  Check,
  FileLock2,
  FolderOpen,
  Gavel,
  KeyRound,
  Landmark,
  ListChecks,
  Lock,
  Receipt,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
  Wallet,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Chapter, ExternalLink } from "./parts";

/**
 * Chapter 03 of Meet CloudTech: The Counsel's product story. Everything here comes from thecounsels.org
 * (home, features, pricing, security, billing and trust accounting pages, December 2026); the screenshots are the
 * product's own feature screens with sample data from a demo firm. Keep plan-dependent features labelled.
 */

export const COUNSEL_URL = "https://thecounsels.org/";
/** The Zoom form's interest option for The Counsel (see INTEREST_OPTIONS in src/lib/introductions.ts). */
export const COUNSEL_INTEREST = "The Counsel (legal software)";
/** Asks the Zoom form further down the page to tick an interest. */
export const PRESELECT_INTEREST_EVENT = "meet:preselect-interest";

type Shot = "dashboard" | "matters" | "hearings" | "billing" | "documents" | "reports";

/** A real screen from The Counsel in a browser frame, like the product's own site shows them. */
function Screenshot({ name, path, alt, priority = false, className = "" }: { name: Shot; path: string; alt: string; priority?: boolean; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_40px_80px_-45px_rgba(7,27,51,0.75)] ${className}`}>
      <div aria-hidden className="flex items-center gap-1.5 border-b border-black/10 bg-[#f4f1ea] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#e5736b]" />
        <span className="h-2 w-2 rounded-full bg-[#e6b84f]" />
        <span className="h-2 w-2 rounded-full bg-[#6cc07a]" />
        <span className="ml-2 truncate rounded bg-white px-2 py-0.5 text-[0.625rem] text-[#5e5a52]">thecounsels.org/{path}</span>
      </div>
      <img
        src={`/counsel/${name}.webp`}
        srcSet={`/counsel/${name}-720.webp 720w, /counsel/${name}.webp 1280w`}
        sizes="(min-width: 1024px) 720px, 100vw"
        alt={alt}
        width={1280}
        height={800}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="block aspect-[16/10] w-full object-cover object-top"
      />
    </figure>
  );
}

/* ------------------------------------------------------------------ content */

const FACTS = [
  { value: "6", label: "modules, one workspace" },
  { value: "30", label: "days free, no card required" },
  { value: "1", label: "price per firm, not per user" },
  { value: "100%", label: "cloud: office, courtroom or home" },
];

const PROBLEMS = [
  { before: "Client records spread across spreadsheets and inboxes", after: "One searchable record per client, linked to every matter" },
  { before: "“Is the hearing today or Thursday?” in the firm group chat", after: "Every hearing on one calendar, with reminders a day ahead" },
  { before: "Four versions of a filing on a shared drive", after: "Documents filed on the matter, in private storage" },
  { before: "Billable hours reconstructed at month end", after: "Time logged on the matter becomes the invoice" },
  { before: "Chasing who is doing what, and by when", after: "Tasks with a named owner, a priority and a due date" },
];

type Area = {
  id: string;
  n: string;
  icon: typeof Briefcase;
  title: string;
  short: string;
  body: string;
  points: string[];
  shot?: { name: Shot; path: string; alt: string };
};

const AREAS: Area[] = [
  {
    id: "matters",
    n: "01",
    icon: Briefcase,
    title: "Matters & Case Tracking",
    short: "Every engagement numbered, statused and timelined.",
    body: "Each matter is numbered and has a status, a client, a practice area and a named lead lawyer, from first instruction to judgment, with a full audit trail. Nobody has to ask where a case stands.",
    points: ["Status from new to resolved and closed", "Search by title or matter number", "Filter by practice area, export when you need to"],
    shot: { name: "matters", path: "matters", alt: "The Counsel matters list with matter numbers, clients, practice areas and statuses (sample data)" },
  },
  {
    id: "billing",
    n: "02",
    icon: Receipt,
    title: "Billing & Invoicing",
    short: "From time entry to payment received.",
    body: "Log time and disbursements, sweep unbilled work into numbered invoices and reconcile payments as they come in, with earned, collected and owed always in view.",
    points: ["Time entries, expenses and invoices together", "Unbilled work, invoiced, collected and outstanding", "Overdue invoices flagged automatically"],
    shot: { name: "billing", path: "billing", alt: "The Counsel billing screen showing time entries, invoices and outstanding amounts (sample data)" },
  },
  {
    id: "hearings",
    n: "03",
    icon: Gavel,
    title: "Hearings & Calendar",
    short: "Court dates the whole team can see.",
    body: "Record the court, judge, courtroom, date and outcome on the matter. Court dates, mentions and rulings sit on one shared calendar with appointments, and reminders go out before the day.",
    points: ["Court, judge, courtroom and assigned lawyer", "A shared calendar of hearings and appointments", "Email reminders, plus WhatsApp on Professional and above"],
    shot: { name: "hearings", path: "hearings", alt: "The Counsel hearings screen listing upcoming court dates, courts and judges (sample data)" },
  },
  {
    id: "documents",
    n: "04",
    icon: FolderOpen,
    title: "Document Management",
    short: "Files kept with the case they belong to.",
    body: "Contracts, orders, filings and evidence are stored against the matter in encrypted, access-controlled storage, so finding a document never means searching someone's inbox.",
    points: ["Documents filed on the matter", "Private storage with role-based access", "Preview PDFs and images without downloading"],
    shot: { name: "documents", path: "documents", alt: "The Counsel documents screen with files organised by matter (sample data)" },
  },
  {
    id: "reports",
    n: "05",
    icon: BarChart3,
    title: "Reports & Insights",
    short: "Reports a partner can act on.",
    body: "Financial, productivity, matter and client reports that are already there when you need them, filtered by date, lawyer, client or practice area, and exported to Excel in one click.",
    points: ["Collection rate, outstanding and revenue views", "Productivity and workload by lawyer", "Export to Excel in one click"],
    shot: { name: "reports", path: "reports", alt: "The Counsel reports screen with revenue, collections and productivity charts (sample data)" },
  },
  {
    id: "security",
    n: "06",
    icon: ShieldCheck,
    title: "Enterprise Security",
    short: "Your firm's data stays your firm's.",
    body: "Row-level tenant isolation in the database, role-based permissions and an audit log on every important action. Partners decide who sees what, and each person sees only the matters, money and records their job needs.",
    points: ["Each firm's data isolated at the database level", "Roles, permissions and branches", "Who did what and when, including deletions"],
  },
];

type Plan = "Every plan" | "Professional and above" | "Business and Enterprise";

const BEYOND: { icon: typeof Briefcase; title: string; body: string; plan: Plan; extra?: { text: string; plan: Plan } }[] = [
  {
    icon: CalendarClock,
    title: "Time tracking and billing",
    body: "Time is logged on the matter as the work happens, and unbilled time and expenses sweep into a numbered draft invoice in seconds.",
    plan: "Every plan",
  },
  {
    icon: Receipt,
    title: "Invoices and payment records",
    body: "Payments are recorded against invoices as they land, status updates when part or fully paid, and overdue invoices are flagged.",
    plan: "Every plan",
  },
  {
    icon: Landmark,
    title: "Expenses and trust accounting",
    body: "Expenses beside time; a trust ledger for every client that can't be overdrawn, fees paid from trust, and three-way reconciliation.",
    plan: "Every plan",
    extra: { text: "Payroll, payslips, fund requests and expense retirement", plan: "Business and Enterprise" },
  },
  {
    icon: BarChart3,
    title: "Financial reporting",
    body: "Revenue, collection rate, work in progress and billable performance per lawyer, exported to Excel and scoped by role.",
    plan: "Every plan",
  },
  {
    icon: ListChecks,
    title: "Team coordination",
    body: "Tasks with owners and deadlines tied to matters, a shared firm calendar, notifications and reminders.",
    plan: "Every plan",
    extra: { text: "Team messaging and WhatsApp reminders", plan: "Professional and above" },
  },
  {
    icon: Sparkles,
    title: "AI-assisted matter work",
    body: "Matter summaries, chat with a matter, and an assistant that answers from your firm's own records. A drafting aid, not legal advice.",
    plan: "Professional and above",
  },
];

const FLOW = ["Time logged", "Invoice drafted", "Sent to client", "Payment recorded", "Reports updated"];

const PRACTICES = [
  { who: "Solo practitioners", body: "Matters, billing and hearings without the overhead of a team." },
  { who: "Small law firms", body: "A shared calendar, client base and one source of truth." },
  { who: "Growing firms", body: "Billing, permissions and reporting that scale with headcount." },
  { who: "Multi-partner practices", body: "Firm-wide visibility, granular roles and reporting at scale." },
  { who: "In-house legal teams", body: "Matters, hearings, documents and tasks for a legal department." },
];

const ROLES = [
  { icon: Briefcase, who: "Partners", body: "Live dashboards, firm-wide revenue, and the say on who sees what." },
  { icon: Users, who: "Associates", body: "Their matters, tasks and hearings, and their own billable hours." },
  { icon: FolderOpen, who: "Administrative staff", body: "Clients, documents, calendar and appointments; HR on Professional and above." },
  { icon: Wallet, who: "Finance teams", body: "Invoices, payments and trust money. Only partners and finance move client funds." },
];

const SECURITY = [
  { icon: Lock, title: "Firm-level data isolation", body: "Row-level security in the database refuses any request for another firm's data, tested after every release." },
  { icon: KeyRound, title: "Role-based access", body: "Roles, permissions and branches limit each person to the records their job needs." },
  { icon: ScrollText, title: "Audit logs", body: "Who did what and when, including changes and deletions." },
  { icon: FileLock2, title: "Encrypted storage", body: "TLS in transit; database and documents encrypted at rest with AES-256." },
];

/* ------------------------------------------------------------------ pieces */

function PlanTag({ plan, tone = "light" }: { plan: Plan; tone?: "light" | "navy" }) {
  const every = plan === "Every plan";
  const cls =
    tone === "navy"
      ? every
        ? "border-white/25 text-white/75"
        : "border-gold/60 bg-gold/10 text-gold"
      : every
        ? "border-line-strong text-muted"
        : "border-brass/50 bg-brass-pale/50 text-brass-dark";
  return <span className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] ${cls}`}>{plan}</span>;
}

function SubHeading({ kicker, title, intro, light }: { kicker: string; title: ReactNode; intro?: ReactNode; light?: boolean }) {
  return (
    <Reveal>
      <p className={`text-[0.75rem] font-semibold uppercase tracking-[0.22em] ${light ? "text-gold" : "text-brass-dark"}`}>{kicker}</p>
      <h3 className={`mt-4 max-w-3xl font-serif text-[1.9rem] leading-[1.1] tracking-[-0.015em] sm:text-[2.5rem] ${light ? "text-white" : ""}`}>{title}</h3>
      {intro && <p className={`mt-4 max-w-2xl text-[1.0625rem] leading-relaxed ${light ? "text-white/70" : "text-muted"}`}>{intro}</p>}
    </Reveal>
  );
}

/** The six core areas: cards that switch the screen shown beside them. Every panel is in the HTML for search engines. */
function CoreAreas() {
  const [active, setActive] = useState(AREAS[0].id);
  const current = AREAS.find((a) => a.id === active) ?? AREAS[0];
  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div role="tablist" aria-label="The Counsel's core areas" aria-orientation="vertical" className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:col-span-5 lg:mx-0 lg:grid lg:grid-cols-1 lg:gap-2.5 lg:overflow-visible lg:px-0 lg:pb-0">
        {AREAS.map((a) => {
          const on = a.id === active;
          return (
            <button
              key={a.id}
              id={`counsel-tab-${a.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`counsel-panel-${a.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(a.id)}
              onKeyDown={(e) => {
                const i = AREAS.findIndex((x) => x.id === a.id);
                const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
                if (!next) return;
                e.preventDefault();
                const t = AREAS[(i + next + AREAS.length) % AREAS.length];
                setActive(t.id);
                document.getElementById(`counsel-tab-${t.id}`)?.focus();
              }}
              className={`group flex w-[15.5rem] shrink-0 snap-start items-start gap-3.5 rounded-xl border p-4 text-left transition-colors lg:w-auto ${
                on ? "border-navy bg-navy text-white shadow-[0_20px_40px_-30px_rgba(7,27,51,0.9)]" : "border-line bg-white hover:border-gold dark:bg-paper"
              }`}
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${on ? "bg-gold text-navy" : "bg-brass-pale/60 text-brass-dark"}`}>
                <a.icon aria-hidden className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <span className="min-w-0">
                <span className={`block font-serif text-[0.8rem] ${on ? "text-gold" : "text-brass-accent"}`}>{a.n}</span>
                <span className="block text-[0.975rem] font-semibold leading-snug">{a.title}</span>
                <span className={`mt-0.5 block text-[0.8125rem] leading-snug ${on ? "text-white/70" : "text-muted"}`}>{a.short}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7">
        {AREAS.map((a) => (
          <div
            key={a.id}
            id={`counsel-panel-${a.id}`}
            role="tabpanel"
            aria-labelledby={`counsel-tab-${a.id}`}
            hidden={a.id !== current.id}
            tabIndex={0}
            className="outline-none"
          >
            {a.shot ? (
              <Screenshot name={a.shot.name} path={a.shot.path} alt={a.shot.alt} />
            ) : (
              <div className="rounded-xl bg-navy p-6 text-white sm:p-8">
                <ShieldCheck aria-hidden className="h-9 w-9 text-gold" strokeWidth={1.5} />
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {["Row-level tenant isolation", "Role-based permissions", "Branches for multi-office firms", "Audit log on every important action", "Encrypted document storage", "Excel export of your records, any time"].map((x) => (
                    <li key={x} className="flex items-start gap-2 text-[0.9rem] text-white/85">
                      <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      {x}
                    </li>
                  ))}
                </ul>
                <a href="#counsel-security" className="mt-6 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-gold hover:text-gold-soft">
                  More on security and trust <ArrowDown aria-hidden className="h-4 w-4" />
                </a>
              </div>
            )}
            <h4 className="mt-6 font-serif text-[1.5rem] leading-tight">{a.title}</h4>
            <p className="mt-2 text-[1rem] leading-relaxed text-muted">{a.body}</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-3">
              {a.points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[0.875rem] leading-snug text-ink/85">
                  <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mt-4 text-[0.75rem] text-subtle">Screens from The Counsel, with sample data from a demo firm.</p>
      </div>
    </div>
  );
}

function ZoomInvite({ tone = "light" }: { tone?: "light" | "navy" }) {
  return (
    <a
      href="#conversation"
      onClick={() => window.dispatchEvent(new CustomEvent(PRESELECT_INTEREST_EVENT, { detail: COUNSEL_INTEREST }))}
      className={`group inline-flex min-h-12 items-center gap-2 rounded-lg border px-5 py-3 text-[0.9375rem] font-semibold transition-colors ${
        tone === "navy" ? "border-white/25 text-white hover:border-gold hover:text-gold" : "border-line-strong text-ink hover:border-navy"
      }`}
    >
      <Video aria-hidden className="h-4 w-4" />
      Join our introductory Zoom conversation
    </a>
  );
}

/* ------------------------------------------------------------------ chapter */

export function CounselChapter() {
  return (
    <>
      {/* Introduction and the problem */}
      <Chapter n={3} id="the-counsel" label="CloudTech Legal Suite">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-6">
            <Reveal>
              <img src="/counsel/counsel-symbol-gold.svg" alt="" width={44} height={44} className="mt-7 h-10 w-10" />
            </Reveal>
            <Reveal>
              <h2 id="the-counsel-title" className="mt-5 font-serif text-[2.2rem] leading-[1.06] tracking-[-0.02em] sm:text-[2.9rem] lg:text-[3.1rem]">
                The Counsel – More Than Case Management.{" "}
                <span className="text-brass-accent">A Complete Workspace for Modern Law Firms.</span>
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="mt-6 text-[1.0625rem] leading-relaxed text-muted">
                The Counsel is legal practice management software, delivered as a cloud service, that brings a firm's whole practice into one secure
                workspace: matters, clients, hearings, documents, tasks, billing, trust accounting and reporting. Partners, associates, administrative
                staff and finance all work from the same record of each case, from first filing to final invoice.
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/80 pt-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {FACTS.map((f) => (
                  <div key={f.label}>
                    <dt className="sr-only">{f.label}</dt>
                    <dd>
                      <span className="block font-serif text-[2rem] leading-none text-navy dark:text-gold">{f.value}</span>
                      <span className="mt-1.5 block text-[0.8125rem] leading-snug text-muted">{f.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <Reveal delay={120} className="lg:col-span-6">
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 rounded-[1.5rem] bg-navy sm:-inset-6 sm:rounded-[1.75rem]" />
              <div aria-hidden className="absolute -inset-3 rounded-[1.5rem] bg-[radial-gradient(circle_at_85%_5%,rgba(198,161,91,0.35),transparent_55%)] sm:-inset-6 sm:rounded-[1.75rem]" />
              <Screenshot
                name="dashboard"
                path="dashboard"
                alt="The Counsel dashboard: items needing attention, active matters, hearings this week, revenue and outstanding invoices (sample data)"
                className="relative"
              />
              <p className="relative mt-4 text-[0.75rem] text-white/60">The dashboard: what needs you today, at a glance. Sample data from a demo firm.</p>
            </div>
          </Reveal>
        </div>

        {/* The problem */}
        <div className="mt-14 grid gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SubHeading
              kicker="The problem we solve"
              title="Legal work is detail work."
              intro="Too many firms still run that detail on spreadsheets, shared drives, email threads and group chats, with administrative work done by hand. Client records are fragmented, matter status lives in someone's head, court dates are passed around in messages, documents exist in several versions, and billing is pieced together at month end. That is how deadlines get missed and billable time goes unbilled."
            />
          </div>
          <Reveal delay={80} className="lg:col-span-7">
            <ul className="divide-y divide-line border-y border-ink/80">
              {PROBLEMS.map((p) => (
                <li key={p.before} className="grid gap-1.5 py-4 sm:grid-cols-2 sm:gap-6">
                  <p className="text-[0.9375rem] leading-snug text-subtle line-through decoration-subtle/40">{p.before}</p>
                  <p className="flex items-start gap-2 text-[0.9375rem] font-medium leading-snug text-ink">
                    <ArrowRight aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                    {p.after}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Chapter>

      {/* Six core areas */}
      <section aria-labelledby="counsel-areas-title" className="bg-ivory py-16 sm:py-20">
        <div className="container-page">
          <SubHeading
            kicker="Six core areas"
            title={<span id="counsel-areas-title">One workspace. The whole practice.</span>}
            intro="Purpose-built modules that talk to each other, so a logged hour becomes an invoice, and an invoice becomes insight."
          />
          <CoreAreas />
        </div>
      </section>

      {/* Beyond case management */}
      <section aria-labelledby="counsel-beyond-title" className="relative overflow-hidden bg-navy py-16 text-white sm:py-20">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_0%,rgba(198,161,91,0.16),transparent_50%)]" />
        <div className="container-page relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SubHeading
                light
                kicker="Beyond case management"
                title={<span id="counsel-beyond-title">From courtroom to collections, and the firm around it.</span>}
                intro="The Counsel runs the business of the practice too. Each feature shows the plans that include it."
              />
            </div>
            <Reveal className="lg:col-span-5">
              <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2 text-[0.75rem] lg:justify-end" aria-label="How billing flows in The Counsel">
                {FLOW.map((step, i) => (
                  <li key={step} className="flex items-center gap-1.5">
                    <span className="rounded-full border border-gold/50 bg-gold/10 px-2.5 py-1 font-semibold text-gold-soft">{step}</span>
                    {i < FLOW.length - 1 && <ArrowRight aria-hidden className="h-3 w-3 text-gold/70" />}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <div className="-mx-5 mt-10 flex snap-x items-start gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:items-stretch sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {BEYOND.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) * 60} className="w-[17rem] shrink-0 snap-start rounded-xl border border-white/10 bg-navy-2 p-5 sm:w-auto">
                <div className="flex items-center gap-3">
                  <b.icon aria-hidden className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.6} />
                  <h4 className="font-serif text-[1.15rem] leading-tight">{b.title}</h4>
                </div>
                <p className="mt-2.5 text-[0.875rem] leading-relaxed text-white/70">{b.body}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <PlanTag plan={b.plan} tone="navy" />
                </div>
                {b.extra && (
                  <p className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3 text-[0.8125rem] text-white/70">
                    {b.extra.text}
                    <PlanTag plan={b.extra.plan} tone="navy" />
                  </p>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for, security, why we built it, call to action */}
      <section aria-labelledby="counsel-who-title" className="bg-white py-16 sm:py-20 dark:bg-paper">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SubHeading
                kicker="Built for legal professionals"
                title={<span id="counsel-who-title">From a solo practice to a multi-partner firm.</span>}
                intro="One price per firm, not per lawyer: Basic for up to 3 users, Professional up to 10, Business up to 25, and Enterprise beyond."
              />
              <Reveal>
                <dl className="mt-8 divide-y divide-line border-y border-ink/80">
                  {PRACTICES.map((p) => (
                    <div key={p.who} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                      <dt className="font-serif text-[1.1rem] leading-snug">{p.who}</dt>
                      <dd className="text-[0.9rem] leading-relaxed text-muted">{p.body}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
            <Reveal delay={80} className="self-end rounded-2xl bg-ivory p-6 sm:p-8 lg:col-span-6">
              <h4 className="text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-subtle">Everyone at the firm, each with the right view</h4>
              <ul className="mt-5 grid gap-5 sm:grid-cols-2">
                {ROLES.map((r) => (
                  <li key={r.who}>
                    <p className="flex items-center gap-2 font-semibold">
                      <r.icon aria-hidden className="h-4 w-4 text-brass-dark" strokeWidth={1.8} />
                      {r.who}
                    </p>
                    <p className="mt-1 text-[0.875rem] leading-relaxed text-muted">{r.body}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Security and trust */}
          <div id="counsel-security" className="mt-14 grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <SubHeading
                kicker="Security and trust"
                title="Client confidences stay confidential."
                intro="Built so a firm's information stays encrypted, stays inside the firm, and is seen only by the people it chooses."
              />
            </div>
            <div className="lg:col-span-8">
              <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {SECURITY.map((s, i) => (
                  <Reveal as="li" key={s.title} delay={(i % 2) * 60} className="flex gap-3.5">
                    <s.icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-brass-dark" strokeWidth={1.7} />
                    <span>
                      <span className="block font-semibold">{s.title}</span>
                      <span className="mt-0.5 block text-[0.875rem] leading-relaxed text-muted">{s.body}</span>
                    </span>
                  </Reveal>
                ))}
              </ul>
              <Reveal className="mt-6 rounded-xl border border-line p-5 text-[0.85rem] leading-relaxed text-muted">
                <p>
                  <span className="font-semibold text-ink">Privacy approach.</span> The firm owns its data: it is processed only to provide the service, never
                  sold or used for advertising, and exportable to Excel at any time. Nobody at The Counsel sees a firm's records without time-limited
                  permission from the firm, and AI features never train on firm data. Data is hosted on AWS in the EU; the infrastructure (Supabase and
                  Vercel) is SOC 2 Type II audited, though The Counsel does not yet hold its own SOC 2 report.{" "}
                  <a href="https://thecounsels.org/security" target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-brass/50 underline-offset-4 hover:decoration-brass">
                    Security details
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </p>
              </Reveal>
            </div>
          </div>

          {/* Why we built it, and the call to action */}
          <Reveal className="mt-14 overflow-hidden rounded-2xl bg-navy text-white">
            <div className="grid lg:grid-cols-12">
              <div className="p-7 sm:p-10 lg:col-span-7">
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-gold">Why we built it</p>
                <h3 className="mt-4 font-serif text-[1.9rem] leading-[1.1] sm:text-[2.3rem]">Software that follows how a firm actually works.</h3>
                <div className="mt-5 space-y-4 text-[1rem] leading-[1.75] text-white/75">
                  <p>
                    CloudTech Analytics began in data and operations: understanding how work really moves through an organisation, and where it gets
                    stuck. Law firms showed the same pattern. The care lawyers put into their cases was being spent on chasing hearing dates in group
                    chats, hunting for the latest version of a document and rebuilding billable hours at month end. We built The Counsel so that care goes
                    back into the work.
                  </p>
                  <p className="text-white">
                    We are investing in legal technology because practice management is still too often manual for firms in Nigeria and across Africa.
                    Our aim is a workspace built and priced for those firms that stands alongside the best tools anywhere, and serves law firms and
                    lawyers everywhere.
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-start justify-center gap-4 border-t border-white/10 bg-navy-2 p-7 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
                <p className="font-serif text-[1.6rem] leading-tight">See The Counsel for yourself.</p>
                <p className="text-[0.95rem] leading-relaxed text-white/70">Every plan starts with a free 30-day trial, no card required.</p>
                <ExternalLink href={COUNSEL_URL} light>
                  Explore The Counsel
                </ExternalLink>
                <p className="mt-2 border-t border-white/10 pt-5 text-[0.95rem] leading-relaxed text-white/75">
                  Interested in seeing how it works? Join our introductory Zoom conversation.
                </p>
                <ZoomInvite tone="navy" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
