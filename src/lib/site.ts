export const SITE = {
  name: "CloudTech Analytics",
  email: "cloudtechanalytics.consultant@gmail.com",
  phone: "+234 911 559 1877",
  /** WhatsApp number in international format, digits only. */
  whatsapp: "2349115591877",
  location: "Lagos, Nigeria",
  /**
   * Public address used for canonical URLs, social previews and the sitemap.
   * Set VITE_SITE_URL when a custom domain is connected.
   */
  url: ((import.meta.env.VITE_SITE_URL as string | undefined) || "https://www.cloudtechanalytics.com").replace(/\/$/, ""),
  /** Google Search Console HTML-tag verification code (the content="..." value only). */
  googleVerification: (import.meta.env.VITE_GOOGLE_SITE_VERIFICATION as string | undefined) ?? "",
  founder: "John Adeleke",
  /** Social profiles carried over from the previous CloudTech site. */
  linkedin: "https://www.linkedin.com/company/cloudtech-analytics/",
  twitter: "https://twitter.com/cloudtechanalytics",
  instagram: "https://instagram.com/jd_cta",
  tagline: "Technology, data and software built for the way businesses actually work.",
  /** CloudTech Academy: free, self-paced courses (a separate site). */
  academyUrl: ((import.meta.env.VITE_ACADEMY_URL as string | undefined) || "https://academy.cloudtechanalytics.com").replace(/\/$/, ""),
  /** CloudTech Collection: official branded merchandise (a separate site). */
  collectionUrl: ((import.meta.env.VITE_COLLECTION_URL as string | undefined) || "https://collection.cloudtechanalytics.com").replace(/\/$/, ""),
  /**
   * Where the Meet CloudTech Zoom interest form is saved: the CloudTech Academy's Supabase project, which this site
   * shares as its backend. The key is Supabase's public "anon" key (safe in the browser); the database only lets it
   * call submit_introduction_request, and only Academy admins can read the requests.
   */
  formsBackend: {
    url: ((import.meta.env.VITE_FORMS_SUPABASE_URL as string | undefined) || "https://dwrulmgzgkfzrtayomvy.supabase.co").replace(/\/$/, ""),
    anonKey: (import.meta.env.VITE_FORMS_SUPABASE_ANON_KEY as string | undefined) || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3cnVsbWd6Z2tmenJ0YXlvbXZ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA3NjA2NzcsImV4cCI6MjEwNjMzNjY3N30.1sQWy0hJqQl-qzAewhtjKvJjvtJeTPhuhV6qJDLtS1g",
  },
} as const;

export const mailto = (subject?: string, body?: string) => {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${SITE.email}${query ? `?${query}` : ""}`;
};

export const whatsapp = (text?: string) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const NAV_LINKS = [
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/training", label: "Training" },
  { to: "/about", label: "About" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;
