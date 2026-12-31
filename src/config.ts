// TODO: Counsel should review every document on this site before publishing. These drafts are not legal advice.
// Open items are marked [CONFIRM: ...] and [DECISION NEEDED]. List them with: grep -rnE "\[(CONFIRM|DECISION)" src
export const SITE = {
  name: "CD-AI Legal",
  legalName: "Chapman Digital LLC",
  address: ["500 Grossman Dr # 1198", "Braintree, MA 02184, USA"],
  phone: { label: "+1 781-412-5683", href: "tel:+17814125683" },
  url: "https://legal.chapmandigital.ai",
  app: "https://chapmandigital.ai",
  company: "https://chapmandigital.com",
  companyLegal: "https://chapmandigital.com/legal/",
};

// Order, footer labels, and summaries for the documents listed on the home page and in the footer.
export const DOCUMENTS = [
  {
    id: "terms",
    href: "/terms/",
    label: "Terms",
    summary:
      "Sets the rules for using CD-AI and its models, including Triavera AI: eligibility, acceptable use, sharing and channels, ownership of your content and outputs, model training, copyright, business use, and binding arbitration of disputes.",
    topics: ["Content & training", "Copyright", "Arbitration"],
  },
  {
    id: "privacy",
    href: "/privacy/",
    label: "Privacy",
    summary:
      "Explains how CD-AI handles accounts, chats, uploaded files, memory, notes, channels, and shared links, including administrator access, AI processing and model training, tracking, retention, and your privacy choices.",
    topics: ["Chats & uploads", "AI providers & training", "Privacy requests"],
  },
  {
    id: "acceptable-use",
    href: "/acceptable-use/",
    label: "Acceptable Use",
    summary:
      "Lists what you may not do with CD-AI, its models, tools, and sub-agents, how to report abuse, and how we enforce the rules.",
    topics: ["Prohibited uses", "Reporting abuse", "Enforcement"],
  },
  {
    id: "cookies",
    href: "/cookies/",
    label: "Cookies & Tracking",
    summary:
      "Describes the cookies, analytics, error monitoring, advertising pixels, and session replay used on CD-AI, and how to opt out of targeted advertising and sharing.",
    topics: ["Tracking tools", "Global Privacy Control", "Do Not Sell or Share"],
  },
  {
    id: "subprocessors",
    href: "/subprocessors/",
    label: "Subprocessors",
    summary:
      "Describes the types of outside services that help run CD-AI, what each one does, what data it receives, and whether it may train on submitted content.",
    topics: ["AI providers", "Hosting & storage", "Analytics & ads"],
  },
  {
    id: "accessibility",
    href: "/accessibility/",
    label: "Accessibility",
    summary: "Explains how to report an accessibility problem with CD-AI or this site, and what to include so we can fix it.",
    topics: ["Report a problem", "Other formats"],
  },
] as const;

export const DO_NOT_SELL = {
  label: "Do Not Sell or Share My Personal Information",
  href: "/cookies/#do-not-sell-or-share",
};

// Shown by src/components/ContactBlock.astro on every page. Delete a `note` once it is confirmed.
export const CONTACTS: { label: string; email: string; note?: string }[] = [
  { label: "Support", email: "support@chapmandigital.com" },
  { label: "Legal notices", email: "legal@chapmandigital.com" },
  { label: "Privacy requests", email: "privacy@chapmandigital.com" },
  { label: "Security", email: "security@chapmandigital.com", note: "[CONFIRM: mailbox exists]" },
];
