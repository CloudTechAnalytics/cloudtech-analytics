import { useEffect, useId, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Briefcase, Check, Copy, Mail, MessageCircle, Share2, Video } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { breadcrumbs, founderJsonLd } from "@/lib/schema";
import { SITE, mailto, whatsapp } from "@/lib/site";
import { FOUNDER } from "@/lib/team";
import { PRINCIPLES, PRODUCTS, SERVICES, VALUES } from "@/lib/content";
import { COUNTRIES, INTEREST_OPTIONS, SubmitError, submitIntroduction } from "@/lib/introductions";
import { Reveal } from "@/components/Reveal";
import { ManifestPreview } from "@/components/ProductPreview";
import { Chapter, ExternalLink, Headline } from "@/sections/meet/parts";
import { CounselChapter, PRESELECT_INTEREST_EVENT } from "@/sections/meet/CounselChapter";

const PATH = "/meet-cloudtech";
const PAGE_URL = `${SITE.url}${PATH}`;
const TITLE = "Building Technology. Creating Opportunities. Shaping Africa's Future. | Meet CloudTech";
const DESCRIPTION =
  "An introduction to CloudTech Analytics and the people, products and ideas behind it, by founder John Adeleke: The Counsel, The Manifest, CloudTech Academy, and an invitation to an introductory Zoom conversation.";
const SHARE_TEXT = "Meet CloudTech: founder John Adeleke on CloudTech Analytics, The Counsel, The Manifest and CloudTech Academy.";

const MANIFEST = PRODUCTS.find((p) => p.slug === "manifest")!;

const CHAPTERS = [
  { id: "founder", label: "The founder" },
  { id: "cloudtech", label: "CloudTech Analytics" },
  { id: "the-counsel", label: "The Counsel" },
  { id: "the-manifest", label: "The Manifest" },
  { id: "academy", label: "CloudTech Academy" },
  { id: "vision", label: "Our vision" },
  { id: "collaborate", label: "Collaboration" },
  { id: "conversation", label: "Let's talk" },
] as const;

const COLLABORATORS = [
  {
    who: "Businesses",
    body: "Software, data and automation built around how your operations run, or The Counsel and The Manifest for your team.",
  },
  {
    who: "Entrepreneurs",
    body: "A technical partner to think through a product, a workflow or the data behind a decision.",
  },
  {
    who: "Universities",
    body: "Analytics curriculum, joint bootcamps and practical learning pathways for students.",
  },
  {
    who: "Institutions",
    body: "Workforce training, data programmes and technology for organisations with complex processes.",
  },
  {
    who: "Professionals",
    body: "Courses and programmes that build practical skills, and opportunities to teach and build with us.",
  },
];


function ProductFeature({
  n,
  id,
  product,
  preview,
  flip,
}: {
  n: number;
  id: string;
  product: (typeof PRODUCTS)[number];
  preview: ReactNode;
  flip?: boolean;
}) {
  const [before, accent, after] = product.headline;
  return (
    <Chapter n={n} id={id} label={product.label} tone={flip ? "tint" : "light"}>
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
          <Headline id={id}>{product.name}</Headline>
          <Reveal>
            <p className="mt-4 font-serif text-[1.35rem] leading-snug text-ink/80 sm:text-[1.6rem]">
              {before}
              <span className="text-brass-accent">{accent}</span>
              {after}
            </p>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-muted">
              {product.description} {product.longDescription}
            </p>
            <p className="mt-4 text-[0.9375rem] text-muted">
              <span className="font-semibold text-ink">Built for:</span> {product.audience.toLowerCase()}.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <ul className="mt-8 grid gap-x-6 border-t border-ink/80 sm:grid-cols-2">
              {product.modules.map((m) => (
                <li key={m.name} className="border-b border-line py-3.5">
                  <p className="text-[0.9375rem] font-semibold">{m.name}</p>
                  <p className="mt-0.5 text-[0.875rem] leading-relaxed text-muted">{m.detail}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ExternalLink href={product.href}>{product.cta}</ExternalLink>
            </div>
          </Reveal>
        </div>
        <Reveal delay={120} className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
          <figure className="relative mx-auto max-w-lg">
            <div aria-hidden className="absolute -inset-3 rounded-[1.5rem] bg-navy sm:-inset-6 sm:rounded-[1.75rem]" />
            <div aria-hidden className="absolute -inset-3 rounded-[1.5rem] bg-[radial-gradient(circle_at_80%_10%,rgba(198,161,91,0.35),transparent_55%)] sm:-inset-6 sm:rounded-[1.75rem]" />
            <div className="relative">{preview}</div>
            <ul className="relative mt-6 grid gap-2 sm:grid-cols-2">
              {product.facts.map((f) => (
                <li key={f} className="flex items-start gap-2 text-[0.8125rem] leading-snug text-white/85">
                  <Check aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                  {f}
                </li>
              ))}
            </ul>
            <figcaption className="relative mt-5 text-[0.75rem] text-white/50">An illustrative view of {product.name}.</figcaption>
          </figure>
        </Reveal>
      </div>
    </Chapter>
  );
}

/** Decorative fragment in the style of the product previews: what the Academy offers, with no invented numbers. */
function AcademyPreview() {
  const rows = [
    { k: "Self-paced courses", v: "Free" },
    { k: "Skill badges", v: "Per module" },
    { k: "Professional programmes", v: "Live" },
    { k: "Challenges", v: "Cohort-based" },
  ];
  return (
    <div aria-hidden className="rounded-xl border border-line bg-paper p-5 text-ink shadow-[0_24px_48px_-32px_rgba(23,23,23,0.3)]">
      <div className="flex items-center justify-between">
        <p className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-brass-dark">CloudTech Academy</p>
        <span className="rounded-md bg-sand px-2 py-0.5 text-[0.625rem] font-medium text-muted">Learning</span>
      </div>
      <p className="mt-2 font-serif text-[1.2rem] font-bold leading-snug">Your learning path</p>
      <dl className="mt-4 divide-y divide-line border-y border-line">
        {rows.map((r) => (
          <div key={r.k} className="flex items-center justify-between py-2.5 text-[0.75rem]">
            <dt className="text-subtle">{r.k}</dt>
            <dd className="rounded-full border border-brass/50 bg-brass-pale/40 px-2 py-0.5 font-medium text-brass-dark">{r.v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex items-center gap-2 rounded-lg bg-sand px-3 py-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-brass bg-brass-pale text-brass-dark">
          <Check className="h-3.5 w-3.5" />
        </span>
        <p className="text-[0.75rem]">
          <span className="block text-subtle">On completion</span>
          <span className="font-serif text-[0.95rem] font-bold">Certificate you can share</span>
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ sharing */

function ShareBar({ tone = "light" }: { tone?: "light" | "navy" }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function"), []);
  const url = `${PAGE_URL}?utm_source=share`;
  const btn =
    tone === "navy"
      ? "border-white/20 text-white hover:border-gold hover:text-gold"
      : "border-line-strong text-ink hover:border-ink/50";
  const links = [
    { label: "WhatsApp", icon: MessageCircle, href: `https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT}\n${PAGE_URL}?utm_source=whatsapp`)}` },
    { label: "LinkedIn", icon: Briefcase, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${PAGE_URL}?utm_source=linkedin`)}` },
    { label: "Email", icon: Mail, href: `mailto:?subject=${encodeURIComponent("Meet CloudTech")}&body=${encodeURIComponent(`${SHARE_TEXT}\n\n${PAGE_URL}?utm_source=email`)}` },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target={l.label === "Email" ? undefined : "_blank"}
          rel="noopener noreferrer"
          className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-[0.8125rem] font-semibold transition-colors ${btn}`}
        >
          <l.icon aria-hidden className="h-4 w-4" />
          {l.label}
          {l.label !== "Email" && <span className="sr-only">(opens in a new tab)</span>}
        </a>
      ))}
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            window.prompt("Copy this link:", url);
          }
        }}
        className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-[0.8125rem] font-semibold transition-colors ${btn}`}
      >
        {copied ? <Check aria-hidden className="h-4 w-4" /> : <Copy aria-hidden className="h-4 w-4" />}
        {copied ? "Link copied" : "Copy link"}
      </button>
      {canShare && (
        <button
          type="button"
          onClick={() => navigator.share({ title: "Meet CloudTech", text: SHARE_TEXT, url }).catch(() => undefined)}
          className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-[0.8125rem] font-semibold transition-colors ${btn}`}
        >
          <Share2 aria-hidden className="h-4 w-4" /> More
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ the form */

type Fields = { name: string; email: string; organisation: string; country: string; message: string; website: string };
type Errors = Partial<Record<"name" | "email" | "country" | "interests" | "consent", string>>;
const ORDER: (keyof Errors)[] = ["name", "email", "country", "interests", "consent"];

const inputCls =
  "mt-2 block w-full rounded-lg border bg-white px-4 py-3.5 text-[1rem] text-navy placeholder:text-navy/40 transition-colors focus:border-gold focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

function Label({ htmlFor, children, optional }: { htmlFor: string; children: ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="flex items-baseline justify-between text-[0.875rem] font-medium text-white">
      {children}
      {optional && <span className="text-[0.75rem] font-normal text-white/55">Optional</span>}
    </label>
  );
}

function FieldError({ id, children }: { id: string; children?: string }) {
  return children ? (
    <p id={id} className="mt-2 text-[0.8125rem] text-[#ffb4a8]">
      {children}
    </p>
  ) : null;
}

function InterestForm() {
  const uid = useId();
  const [f, setF] = useState<Fields>({ name: "", email: "", organisation: "", country: "", message: "", website: "" });
  const [interests, setInterests] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState<string | null>(null);

  useEffect(() => {
    const tick = (e: Event) => {
      const option = (e as CustomEvent<string>).detail;
      if (!(INTEREST_OPTIONS as readonly string[]).includes(option)) return;
      setInterests((xs) => (xs.includes(option) ? xs : [...xs, option]));
      setErrors((er) => ({ ...er, interests: undefined }));
    };
    window.addEventListener(PRESELECT_INTEREST_EVENT, tick);
    return () => window.removeEventListener(PRESELECT_INTEREST_EVENT, tick);
  }, []);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF((x) => ({ ...x, [k]: e.target.value }));
    if (k in errors) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (f.name.trim().length < 2) e.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email address, so we can send the Zoom details.";
    if (f.country.trim().length < 2) e.country = "Please tell us which country you're in.";
    if (interests.length === 0) e.interests = "Please choose at least one area.";
    if (!consent) e.consent = "Please tick this box so we can contact you about the conversation.";
    return e;
  };

  const summary = () =>
    [
      "Hello CloudTech, I'd like to join an introductory Zoom conversation.",
      "",
      `Name: ${f.name.trim()}`,
      `Email: ${f.email.trim()}`,
      f.organisation.trim() && `Organisation: ${f.organisation.trim()}`,
      `Country: ${f.country.trim()}`,
      `Interested in: ${interests.join(", ")}`,
      f.message.trim() && `\n${f.message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

  const submit = async () => {
    // Bots fill the hidden "website" field; people never see it.
    if (f.website) {
      setState("sent");
      return;
    }
    const found = validate();
    setErrors(found);
    const first = ORDER.find((k) => found[k]);
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setState("sending");
    setFailure(null);
    try {
      await submitIntroduction({ ...f, interests, consent });
      setState("sent");
    } catch (e) {
      setState("idle");
      setFailure(e instanceof SubmitError && e.fromServer ? e.message : "We couldn't save your request just now.");
    }
  };

  if (state === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-gold/40 bg-navy-2 p-7 sm:p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy">
          <Check aria-hidden className="h-6 w-6" />
        </span>
        <h3 className="mt-6 font-serif text-[1.9rem] leading-tight text-white">Thank you{f.name.trim() ? `, ${f.name.trim().split(/\s+/)[0]}` : ""}.</h3>
        <p className="mt-3 text-[1.0625rem] leading-relaxed text-white/75">
          Your interest is noted. We'll email {f.email.trim() ? <strong className="text-white">{f.email.trim()}</strong> : "you"} with the date and the Zoom link
          for the next introductory conversation.
        </p>
        <p className="mt-6 text-[0.9375rem] text-white/60">Know someone who should be in the room? Share this page with them.</p>
        <div className="mt-4">
          <ShareBar tone="navy" />
        </div>
      </div>
    );
  }

  const a = (k: keyof Errors) => ({
    id: `${uid}-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-error` : undefined,
  });
  const border = (k: keyof Errors) => (errors[k] ? "border-[#ffb4a8]" : "border-white/15");

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
      aria-label="Express interest in the Zoom conversation"
      className="rounded-2xl border border-white/10 bg-navy-2 p-6 shadow-[0_40px_80px_-50px_rgba(0,0,0,0.8)] sm:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${uid}-name`}>Full name</Label>
          <input type="text" autoComplete="name" value={f.name} onChange={set("name")} maxLength={120} className={`${inputCls} ${border("name")}`} {...a("name")} />
          <FieldError id={`${uid}-name-error`}>{errors.name}</FieldError>
        </div>
        <div>
          <Label htmlFor={`${uid}-email`}>Email</Label>
          <input type="email" inputMode="email" autoComplete="email" value={f.email} onChange={set("email")} maxLength={200} className={`${inputCls} ${border("email")}`} {...a("email")} />
          <FieldError id={`${uid}-email-error`}>{errors.email}</FieldError>
        </div>
        <div>
          <Label htmlFor={`${uid}-organisation`} optional>
            Organisation
          </Label>
          <input id={`${uid}-organisation`} type="text" autoComplete="organization" value={f.organisation} onChange={set("organisation")} maxLength={160} className={`${inputCls} border-white/15`} />
        </div>
        <div>
          <Label htmlFor={`${uid}-country`}>Country</Label>
          <input type="text" autoComplete="country-name" list={`${uid}-countries`} value={f.country} onChange={set("country")} maxLength={80} className={`${inputCls} ${border("country")}`} {...a("country")} />
          <datalist id={`${uid}-countries`}>
            {COUNTRIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          <FieldError id={`${uid}-country-error`}>{errors.country}</FieldError>
        </div>

        <fieldset className="sm:col-span-2" aria-describedby={errors.interests ? `${uid}-interests-error` : undefined}>
          <legend className="text-[0.875rem] font-medium text-white">What would you like to talk about?</legend>
          <p className="mt-1 text-[0.8125rem] text-white/55">Choose as many as apply.</p>
          <div id={`${uid}-interests`} tabIndex={-1} className="mt-3 flex flex-wrap gap-2 outline-none">
            {INTEREST_OPTIONS.map((o) => {
              const on = interests.includes(o);
              return (
                <label
                  key={o}
                  className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[0.875rem] transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold ${
                    on ? "border-gold bg-gold text-navy" : "border-white/20 text-white/85 hover:border-gold/70"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={on}
                    onChange={() => {
                      setInterests((xs) => (on ? xs.filter((x) => x !== o) : [...xs, o]));
                      setErrors((er) => ({ ...er, interests: undefined }));
                    }}
                  />
                  {on && <Check aria-hidden className="h-3.5 w-3.5" />}
                  {o}
                </label>
              );
            })}
          </div>
          <FieldError id={`${uid}-interests-error`}>{errors.interests}</FieldError>
        </fieldset>

        <div className="sm:col-span-2">
          <Label htmlFor={`${uid}-message`} optional>
            Anything you'd like us to know
          </Label>
          <textarea id={`${uid}-message`} rows={4} value={f.message} onChange={set("message")} maxLength={1500} className={`${inputCls} resize-y border-white/15`} />
        </div>

        {/* Honeypot: hidden from people and screen readers, filled in by spam bots. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input type="text" tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} />
          </label>
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-[0.9rem] leading-relaxed text-white/80">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                setErrors((er) => ({ ...er, consent: undefined }));
              }}
              className="mt-1 h-4.5 w-4.5 shrink-0 accent-gold"
              {...a("consent")}
            />
            <span>
              I agree that CloudTech Analytics may contact me by email about this conversation and related follow-up. CloudTech won't share my details
              with anyone else.
            </span>
          </label>
          <FieldError id={`${uid}-consent-error`}>{errors.consent}</FieldError>
        </div>
      </div>

      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-8 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3.5 text-[1rem] font-semibold text-navy transition-colors hover:bg-gold-soft disabled:opacity-70 sm:w-auto"
      >
        <Video aria-hidden className="h-5 w-5" />
        {state === "sending" ? "Sending…" : "Express Interest in the Zoom Conversation"}
      </button>

      <div role="alert" aria-live="assertive">
        {failure && (
          <div className="mt-6 rounded-lg border border-[#ffb4a8]/40 bg-[#ffb4a8]/10 p-4 text-[0.9rem] leading-relaxed text-white">
            <p className="font-medium">{failure}</p>
            <p className="mt-1 text-white/70">You can try again, or send us the same details directly:</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={whatsapp(summary())} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-1.5 text-[0.8125rem] font-semibold hover:border-gold">
                <MessageCircle aria-hidden className="h-4 w-4" /> WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a href={mailto("Meet CloudTech: Zoom conversation", summary())} className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-1.5 text-[0.8125rem] font-semibold hover:border-gold">
                <Mail aria-hidden className="h-4 w-4" /> Email
              </a>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ page */

export default function MeetCloudTech() {
  useSeo({
    title: TITLE,
    description: DESCRIPTION,
    image: "/meet-cloudtech-og.jpg?v=2",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "Meet CloudTech",
        url: PAGE_URL,
        description: DESCRIPTION,
        about: { "@id": `${SITE.url}/#organization` },
        mainEntity: { "@id": `${SITE.url}/about#founder` },
        primaryImageOfPage: `${SITE.url}/meet-cloudtech-og.jpg?v=2`,
      },
      founderJsonLd(),
      breadcrumbs([["Home", "/"], ["About", "/about"], ["Meet CloudTech", PATH]]),
    ],
  });

  return (
    <article>
      {/* ---------- Cover ---------- */}
      <header className="relative isolate overflow-hidden bg-navy text-white">
        {/* A team at work (the homepage's photo), washed into the navy so the headline stays the focus. */}
        <img
          src="/images/hero-team.webp"
          srcSet="/images/hero-team-1000.webp 1000w, /images/hero-team.webp 2000w"
          sizes="100vw"
          alt=""
          width={2000}
          height={1333}
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[center_35%] opacity-[0.14] mix-blend-luminosity grayscale"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,var(--color-navy)_25%,rgba(7,27,51,0.75)_60%,rgba(7,27,51,0.9)_100%)]" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(198,161,91,0.22),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgba(12,39,71,0.9),transparent_60%)]" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gold" />
        <div className="container-page relative grid gap-4 pt-14 sm:pt-20 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pt-24">
          <div className="pb-6 sm:pb-10 lg:col-span-7 lg:pb-28">
            <Reveal>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.75rem] font-semibold uppercase tracking-[0.24em] text-gold">
                <span>Meet CloudTech</span>
                <span aria-hidden className="h-px w-8 bg-gold/60" />
                <span className="text-white/60">A CloudTech feature<span className="hidden sm:inline"> · Lagos, Nigeria</span></span>
              </p>
              <h1 className="mt-6 font-serif text-[2.6rem] leading-[1.02] tracking-[-0.025em] sm:text-[3.8rem] lg:text-[4.4rem]">
                Building Technology. <span className="block">Creating Opportunities.</span>{" "}
                <span className="block italic text-gold">Shaping Africa's Future.</span>
              </h1>
              <p className="mt-7 max-w-xl text-[1.125rem] leading-relaxed text-white/75 sm:text-[1.25rem]">
                An introduction to CloudTech Analytics and the people, products and ideas behind it.
              </p>
              <p className="mt-7 flex items-center gap-3 border-t border-white/15 pt-5 text-[0.875rem]">
                <span className="text-white/55">By</span>
                <span>
                  <span className="block font-semibold text-white">{FOUNDER.name}</span>
                  <span className="block text-white/60">Founder, CloudTech Analytics</span>
                </span>
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#conversation"
                  className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3.5 text-[1rem] font-semibold text-navy transition-colors hover:bg-gold-soft"
                >
                  <Video aria-hidden className="h-5 w-5" />
                  Express interest in the Zoom conversation
                </a>
                <a href="#founder" className="inline-flex min-h-13 items-center justify-center gap-2 px-2 text-[0.9375rem] font-semibold text-white/85 hover:text-gold">
                  Read the story <ArrowDown aria-hidden className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160} className="lg:col-span-5 lg:self-end">
            {/* Cover portrait: the founder cut out of his studio backdrop and set on the contents rule, as on a magazine cover. */}
            <figure className="relative mx-auto w-full max-w-[19rem] sm:max-w-[24rem] lg:mr-0 lg:max-w-[29rem]">
              <div aria-hidden className="absolute inset-x-[4%] bottom-0 top-[6%] rounded-t-full bg-[radial-gradient(circle_at_50%_32%,rgba(198,161,91,0.38),rgba(198,161,91,0.1)_45%,transparent_70%)]" />
              <div aria-hidden className="absolute left-1/2 top-[2%] aspect-square w-[78%] -translate-x-1/2 rounded-full border border-gold/45" />
              <picture>
                <source srcSet="/team/john-adeleke-cutout.webp" type="image/webp" />
                <img
                  src="/team/john-adeleke-cutout.png"
                  alt={`Portrait of ${FOUNDER.name}, founder of CloudTech Analytics`}
                  width={448}
                  height={591}
                  fetchPriority="high"
                  className="relative block aspect-448/591 w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
                />
              </picture>
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-navy via-navy/70 to-transparent" />
              <figcaption className="absolute bottom-4 left-0 max-w-[13rem] border-l-2 border-gold pl-3 text-[0.75rem] italic leading-snug text-white/75 sm:bottom-5">
                Pictured: {FOUNDER.name}, founder of CloudTech Analytics.
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Contents: the eight chapters, scrollable on small screens. */}
        <nav aria-label="In this feature" className="relative border-t border-white/10">
          <ol className="container-page flex snap-x gap-6 overflow-x-auto py-4 text-[0.8125rem] [scrollbar-width:none] lg:justify-between">
            {CHAPTERS.map((c, i) => (
              <li key={c.id} className="shrink-0 snap-start">
                <a href={`#${c.id}`} className="inline-flex items-center gap-2 whitespace-nowrap text-white/65 transition-colors hover:text-gold">
                  <span className="font-serif text-gold">{String(i + 1).padStart(2, "0")}</span>
                  {c.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      {/* ---------- 01 Founder ---------- */}
      <Chapter n={1} id="founder" label="Meet the founder">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Headline id="founder">John Adeleke: from data to technology.</Headline>
            <Reveal delay={80} className="mt-10 space-y-5 text-[1.125rem] leading-[1.75] text-muted">
              {FOUNDER.bio.map((p, i) => (
                <p
                  key={p.slice(0, 24)}
                  className={
                    i === 0
                      ? "text-ink/90 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-brass-accent"
                      : ""
                  }
                >
                  {p}
                </p>
              ))}
            </Reveal>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={140}>
              <blockquote className="border-t-2 border-gold pt-6">
                <p className="font-serif text-[1.75rem] leading-[1.2] text-ink">“{PRINCIPLES[0].body}”</p>
                <footer className="mt-4 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-brass-dark">A CloudTech principle</footer>
              </blockquote>
              <h3 className="mt-12 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-subtle">Focus</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {FOUNDER.focus.map((f) => (
                  <li key={f} className="rounded-full border border-line-strong px-3 py-1 text-[0.8125rem] text-ink/80">
                    {f}
                  </li>
                ))}
              </ul>
              <ul className="mt-8 flex gap-6 border-t border-line pt-5">
                {FOUNDER.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold hover:text-brass-dark">
                      {l.label}
                      <ArrowUpRight aria-hidden className="h-4 w-4 text-brass" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </Chapter>

      {/* ---------- 02 CloudTech Analytics ---------- */}
      <Chapter n={2} id="cloudtech" label="The company" tone="tint">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Headline id="cloudtech">CloudTech Analytics</Headline>
            <Reveal>
              <p className="mt-4 font-serif text-[1.35rem] leading-snug text-ink/80 sm:text-[1.6rem]">Data, software, AI and business technology solutions.</p>
            </Reveal>
          </div>
          <Reveal delay={80} className="space-y-5 text-[1.0625rem] leading-relaxed text-muted lg:col-span-6 lg:pt-10">
            <p>
              CloudTech Analytics began with a foundation in data and analytics, helping organisations understand their information and make better decisions.
            </p>
            <p>That foundation has grown into building software, automation and technology around the operational problems businesses face every day.</p>
            <p className="text-ink">
              Today, CloudTech is a technology company, product studio, training provider and consulting partner. We are based in Lagos, Nigeria, and we
              build for organisations in Africa and around the world.
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid border-t border-ink/80 md:grid-cols-3 md:gap-x-10">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 90} className="border-b border-line py-8 md:border-b-0">
              <p className="font-serif text-[0.95rem] text-brass-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-serif text-[1.6rem] leading-tight">{s.title}</h3>
              <p className="mt-3 text-[0.975rem] leading-relaxed text-muted">{s.summary}</p>
              <p className="mt-4 text-[0.8125rem] leading-relaxed text-subtle">{s.capabilities.slice(0, 5).join(" · ")}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <Link to="/services" className="group inline-flex items-center gap-2 text-[0.9375rem] font-semibold hover:text-brass-dark">
            See CloudTech's services <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </Chapter>

      {/* ---------- 03 The Counsel, 04 The Manifest ---------- */}
      <CounselChapter />
      <ProductFeature n={4} id="the-manifest" product={MANIFEST} preview={<ManifestPreview />} flip />

      {/* ---------- 05 Academy ---------- */}
      <Chapter n={5} id="academy" label="Education">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <Headline id="academy">CloudTech Academy</Headline>
            <Reveal>
              <p className="mt-4 font-serif text-[1.35rem] leading-snug text-ink/80 sm:text-[1.6rem]">Professional education and technology skills development.</p>
              <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-muted">
                <p>
                  CloudTech's teaching grew out of the corporate data training John designed and delivered for teams at companies including Union Bank of
                  Nigeria and Chevron Nigeria.
                </p>
                <p>
                  CloudTech Academy is where that teaching lives online: free self-paced courses with skill badges, professional programmes taught live, and
                  cohort-based challenges, across data analytics, AI, business analysis and practical digital skills.
                </p>
                <p>CloudTech also runs professional courses and trains teams inside companies.</p>
              </div>
            </Reveal>
            <Reveal delay={80} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ExternalLink href={SITE.academyUrl}>Visit CloudTech Academy</ExternalLink>
              <Link to="/training" className="group inline-flex min-h-12 items-center gap-2 px-2 text-[0.9375rem] font-semibold hover:text-brass-dark">
                Professional courses <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={120} className="lg:col-span-6">
            <figure className="relative mx-auto max-w-lg">
              <div aria-hidden className="absolute -inset-3 rounded-[1.5rem] bg-navy sm:-inset-6 sm:rounded-[1.75rem]" />
              <div aria-hidden className="absolute -inset-3 rounded-[1.5rem] bg-[radial-gradient(circle_at_20%_90%,rgba(198,161,91,0.3),transparent_55%)] sm:-inset-6 sm:rounded-[1.75rem]" />
              <div className="relative">
                <AcademyPreview />
              </div>
              <figcaption className="relative mt-5 text-[0.75rem] text-white/50">Illustration of what CloudTech Academy offers.</figcaption>
            </figure>
          </Reveal>
        </div>
      </Chapter>

      {/* ---------- 06 Vision ---------- */}
      <Chapter n={6} id="vision" label="Our vision" tone="navy" className="relative overflow-hidden">
        <Headline id="vision" light>
          Built in Africa, for the world, and the <span className="italic text-gold">professionals</span> to build it.
        </Headline>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-5 text-[1.125rem] leading-relaxed text-white/75 lg:col-span-6">
            <p>
              CloudTech's aim is to build technology that fits the way businesses and institutions actually work: their processes, their data and their
              operational realities. We started in Lagos and know African markets first-hand, and we build our products for organisations anywhere: The
              Counsel is open to law firms in any country, with regional pricing and support for each region's data and trust-account rules.
            </p>
            <p>
              Alongside that, we want to develop the professionals who can use, build and improve that technology, in Africa and beyond, so that skills
              and solutions grow together.
            </p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5 lg:col-start-8">
            <ul className="border-t border-white/20">
              {VALUES.map((v) => (
                <li key={v.name} className="flex gap-4 border-b border-white/10 py-4">
                  <span className="w-28 shrink-0 font-serif text-[1.2rem] text-gold">{v.name}</span>
                  <span className="text-[0.9375rem] leading-relaxed text-white/70">{v.body}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Chapter>

      {/* ---------- 07 Collaboration ---------- */}
      <Chapter n={7} id="collaborate" label="Collaboration">
        <Headline id="collaborate">There's room at the table.</Headline>
        <Reveal>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-muted">
            We're open to working with people and organisations who care about practical technology and skills. Here is where we see the most room to work
            together.
          </p>
        </Reveal>
        <ol className="mt-12 border-t border-ink/80">
          {COLLABORATORS.map((c, i) => (
            <Reveal as="li" key={c.who} delay={i * 60} className="grid gap-2 border-b border-line py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6">
              <span className="font-serif text-[0.95rem] text-brass-accent sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-serif text-[1.6rem] leading-tight sm:col-span-4">{c.who}</h3>
              <p className="text-[1rem] leading-relaxed text-muted sm:col-span-7">{c.body}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
          <Link to="/partner" className="group inline-flex items-center gap-2 text-[0.9375rem] font-semibold hover:text-brass-dark">
            How partnerships work <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a href="#conversation" className="group inline-flex items-center gap-2 text-[0.9375rem] font-semibold hover:text-brass-dark">
            Start with a conversation <ArrowDown aria-hidden className="h-4 w-4" />
          </a>
        </Reveal>
      </Chapter>

      {/* ---------- 08 Conversation ---------- */}
      <Chapter n={8} id="conversation" label="Let's have a conversation" tone="navy">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Headline id="conversation" light>
              Join us for an introductory Zoom conversation.
            </Headline>
            <Reveal delay={80}>
              <p className="mt-6 text-[1.0625rem] leading-relaxed text-white/75">
                We're hosting short introductory sessions on Zoom for people and organisations who'd like to know CloudTech better: an
                introduction to the companies and the work, with time for your questions.
              </p>
              <ul className="mt-8 space-y-3 text-[0.975rem] text-white/80">
                {["Tell us who you are and what interests you.", "We'll email you the date and the Zoom link.", "Come with questions, or simply listen in."].map(
                  (s, i) => (
                    <li key={s} className="flex gap-3">
                      <span className="font-serif text-gold">{i + 1}.</span>
                      {s}
                    </li>
                  ),
                )}
              </ul>
              <p className="mt-10 text-[0.875rem] text-white/55">
                Prefer to talk now? Message us on{" "}
                <a href={whatsapp("Hello CloudTech, I saw the Meet CloudTech page.")} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline decoration-gold underline-offset-4">
                  WhatsApp
                  <span className="sr-only">(opens in a new tab)</span>
                </a>{" "}
                or email{" "}
                <a href={mailto("Meet CloudTech")} className="break-all font-semibold text-white underline decoration-gold underline-offset-4">
                  {SITE.email}
                </a>
                .
              </p>
            </Reveal>
          </div>
          <Reveal delay={120} className="relative lg:col-span-7">
            <InterestForm />
          </Reveal>
        </div>
      </Chapter>

      {/* ---------- Share ---------- */}
      <section aria-labelledby="share-title" className="border-t border-line bg-white py-14 dark:bg-paper">
        <div className="container-page flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="share-title" className="font-serif text-[1.6rem]">
              Share this introduction
            </h2>
            <p className="mt-1 text-[0.9375rem] text-muted">Send it to a colleague, a community or an institution that should meet CloudTech.</p>
          </div>
          <ShareBar />
        </div>
      </section>
    </article>
  );
}
