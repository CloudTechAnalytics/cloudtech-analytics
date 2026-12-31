import { SITE } from "./site";

export type IntroductionRequest = {
  name: string;
  email: string;
  organisation: string;
  country: string;
  interests: string[];
  message: string;
  consent: boolean;
};

/** Areas of interest offered on the Meet CloudTech form. */
export const INTEREST_OPTIONS = [
  "The Counsel (legal software)",
  "The Manifest (logistics software)",
  "Data & analytics services",
  "Software, AI & automation",
  "CloudTech Academy & training",
  "University or institutional partnership",
  "Business collaboration",
  "Working with the CloudTech team",
] as const;

const AFRICA = [
  "Nigeria", "Ghana", "Kenya", "South Africa", "Egypt", "Rwanda", "Uganda", "Tanzania", "Ethiopia", "Côte d'Ivoire",
  "Senegal", "Cameroon", "Morocco", "Zambia", "Zimbabwe", "Botswana", "Namibia", "Sierra Leone", "Liberia", "The Gambia",
  "Benin", "Togo", "Malawi", "Mozambique", "Angola", "Tunisia", "Algeria", "Mauritius", "Burkina Faso", "Mali",
  "Niger", "Chad", "Sudan", "South Sudan", "Somalia", "DR Congo", "Republic of the Congo", "Gabon", "Lesotho", "Eswatini",
  "Madagascar", "Burundi", "Djibouti", "Eritrea", "Guinea", "Guinea-Bissau", "Cabo Verde", "Equatorial Guinea", "Libya",
  "Mauritania", "Central African Republic", "São Tomé and Príncipe", "Seychelles", "Comoros",
];

const REST_OF_WORLD = [
  "United Kingdom", "Ireland", "United States", "Canada", "Mexico", "Brazil", "Argentina", "Chile", "Colombia", "Jamaica",
  "Trinidad and Tobago", "Germany", "France", "Netherlands", "Belgium", "Spain", "Portugal", "Italy", "Switzerland",
  "Sweden", "Norway", "Denmark", "Finland", "Poland", "Austria", "Greece", "Turkey", "United Arab Emirates", "Saudi Arabia",
  "Qatar", "Kuwait", "Bahrain", "Oman", "Israel", "Jordan", "Lebanon", "India", "Pakistan", "Bangladesh", "Sri Lanka",
  "China", "Hong Kong", "Japan", "South Korea", "Singapore", "Malaysia", "Indonesia", "Philippines", "Vietnam",
  "Thailand", "Australia", "New Zealand",
];

/** Countries suggested in the form, from anywhere in the world; anyone can type another. */
export const COUNTRIES = [...AFRICA, ...REST_OF_WORLD].sort((a, b) => a.localeCompare(b));

export class SubmitError extends Error {
  /** True when the message comes from the server's own checks and can be shown as is. */
  readonly fromServer: boolean;
  constructor(message: string, fromServer: boolean) {
    super(message);
    this.fromServer = fromServer;
  }
}

/** Where the visitor came from, e.g. ?utm_source=whatsapp, so the team can see which community a request came from. */
function source() {
  if (typeof window === "undefined") return "meet-cloudtech";
  const p = new URLSearchParams(window.location.search);
  const from = [p.get("utm_source"), p.get("utm_campaign"), p.get("ref")].filter(Boolean).join(" / ");
  return `meet-cloudtech${from ? ` (${from})` : ""}`.slice(0, 120);
}

/** Saves a request for an introductory Zoom conversation. Throws SubmitError if it couldn't be saved. */
export async function submitIntroduction(r: IntroductionRequest): Promise<void> {
  const { url, anonKey } = SITE.formsBackend;
  let res: Response;
  try {
    res = await fetch(`${url}/rest/v1/rpc/submit_introduction_request`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: anonKey, Authorization: `Bearer ${anonKey}` },
      body: JSON.stringify({
        p_name: r.name.trim(),
        p_email: r.email.trim(),
        p_organisation: r.organisation.trim() || null,
        p_country: r.country.trim(),
        p_interests: r.interests,
        p_message: r.message.trim() || null,
        p_consent: r.consent,
        p_source: source(),
      }),
    });
  } catch {
    throw new SubmitError("We couldn't reach our server. Please check your connection and try again.", false);
  }
  if (res.ok) return;
  let message = "";
  try {
    const body = (await res.json()) as { message?: string; code?: string };
    // P0001 is a message raised by our own checks in the database, written for the visitor.
    if (body.code === "P0001" && body.message) throw new SubmitError(body.message, true);
    message = body.message ?? "";
  } catch (e) {
    if (e instanceof SubmitError) throw e;
  }
  throw new SubmitError(message ? "Something went wrong on our side while saving your request." : "Your request couldn't be saved.", false);
}
