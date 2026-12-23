/**
 * Site copy. Facts (company details, services, values, mission, vision, policy terms) come from the current
 * public site avanti-capital.com (pages: /, /about/, /services/, /why-choose-me/, /contact/, /refund_returns/).
 * Explanatory copy (how it works, "what this means for you", FAQs) expands on those facts without adding
 * figures, rates, licences or claims the site doesn't make. Items marked TODO need confirmation from Avanti.
 */

export const company = {
  name: "Avanti Capital Limited",
  shortName: "Avanti Capital",
  tagline: "Your home of financial solutions",
  // Source: home page intro.
  intro:
    "We are a trusted loan company dedicated to providing individuals and businesses with accessible, transparent, and innovative financial solutions. Whether you're planning to expand your business, manage unexpected expenses, or invest in your future, Avanti Capital is here to help you achieve your goals with ease and confidence.",
  // Source: contact page.
  phone: "+234 812 770 5733",
  phoneHref: "tel:+2348127705733",
  email: "customercare@avanti-capital.com",
  // Source: Avanti (2026-12-23), general enquiries.
  infoEmail: "info@avanti-capital.com",
  address: "17, Adefolu Drive, Allen, Ikeja, Lagos State, Nigeria",
  mapHref: "https://www.google.com/maps/search/?api=1&query=17+Adefolu+Drive+Allen+Ikeja+Lagos",
  // TODO(content): the current site shows Facebook, Twitter and YouTube icons but they have no working links.
  social: [] as { label: string; href: string }[],
  // TODO(content): office hours are not published on the current site.
};

// Source: home + about pages.
export const mission =
  "Our mission at Avanti Capital Limited is to empower individuals and businesses by providing innovative, transparent, and reliable financial solutions tailored to their unique needs. We are committed to fostering financial growth, building trust, and simplifying the journey toward achieving financial goals.";
export const vision =
  "To be the leading financial solutions provider, recognized for our integrity, innovation, and customer-centric approach, while transforming lives and businesses with simple, transparent, and impactful financial services.";

export const about = [
  "At Avanti Capital Limited, we are committed to delivering innovative and transparent financial solutions that empower individuals and businesses to achieve their goals. As a trusted provider of financial services, we specialize in money lending, fund management, business advisory services, and fundraising.",
  "Our approach is guided by our core values: Diligence, Integrity, Simplicity, Transparency, and Innovations. These principles shape how we interact with our clients, ensuring exceptional service and long-lasting relationships built on trust.",
  "With a team of experienced professionals and a passion for excellence, we simplify the financial journey by offering tailored solutions designed to meet the diverse needs of our clients. Whether you're seeking to grow your business, manage funds effectively, or secure capital for your next big project, Avanti Capital Limited is your reliable partner every step of the way.",
];

export type IconName =
  | "handCoins"
  | "rocket"
  | "lineChart"
  | "briefcase"
  | "users"
  | "eye"
  | "lightbulb"
  | "shieldCheck"
  | "sparkles"
  | "headset"
  | "search"
  | "scale"
  | "fileCheck"
  | "messageCircle"
  | "clipboardCheck"
  | "banknote"
  | "target";

// Source: home page "Our values" (descriptions verbatim).
export const values: { title: string; description: string; icon: IconName }[] = [
  { title: "Diligence", icon: "search", description: "We are thorough and committed, ensuring that every financial solution is designed to meet your needs effectively and efficiently." },
  { title: "Integrity", icon: "shieldCheck", description: "Trust is the foundation of our business. We uphold the highest ethical standards, offering honest and reliable services that you can depend on." },
  { title: "Simplicity", icon: "sparkles", description: "We believe in making financial solutions straightforward. Our processes are clear and user-friendly, saving you time and effort." },
  { title: "Transparency", icon: "eye", description: "At Avanti Capital, there are no hidden fees or confusing terms. We ensure that every step of our service is open and clear, so you stay informed and in control." },
  { title: "Innovations", icon: "lightbulb", description: "We embrace forward-thinking strategies and cutting-edge technologies to deliver solutions that evolve with your financial needs." },
];

// Source: why-choose-me page (first four) and home page (all six); "forYou" expands each point.
export const reasons: { title: string; description: string; icon: IconName; forYou: string[] }[] = [
  {
    title: "Customer-Centric Approach",
    icon: "users",
    description: "We prioritize your unique financial needs, offering flexible loan options designed with your success in mind.",
    forYou: ["We start by understanding your goals, cash flow and timelines.", "Options are shaped around your situation rather than a one-size-fits-all product.", "You get a clear recommendation and the reasoning behind it."],
  },
  {
    title: "Transparency You Can Trust",
    icon: "eye",
    description: "No hidden fees, no surprises—just clear and straightforward terms to ensure a smooth borrowing experience.",
    forYou: ["All costs are set out in writing before you commit.", "Repayment dates and amounts are agreed up front.", "Questions about your account get straight answers."],
  },
  {
    title: "Innovative Solutions",
    icon: "lightbulb",
    description: "Leveraging modern technology and forward-thinking strategies, we provide cutting-edge financial products to meet today's dynamic challenges.",
    forYou: ["Digital processes that reduce paperwork and waiting.", "Solutions that adapt as your needs change.", "Structures designed for today's business realities."],
  },
  {
    title: "Integrity and Reliability",
    icon: "shieldCheck",
    description: "Our reputation is built on trust and honesty. You can count on us to deliver what we promise, every time.",
    forYou: ["Commitments we make are commitments we keep.", "Your information is handled with care and discretion.", "Long-term relationships matter more than one-off deals."],
  },
  {
    title: "Simplified Processes",
    icon: "sparkles",
    description: "We make borrowing easy and hassle-free, saving you time and energy with our user-friendly processes.",
    forYou: ["A clear list of what we need from you.", "Fewer steps between enquiry and decision.", "Plain-language documents you can understand."],
  },
  {
    title: "Expert Support Team",
    icon: "headset",
    description: "Our knowledgeable and friendly team is always ready to guide you and provide personalized assistance at every step.",
    forYou: ["A named contact who knows your account.", "Guidance before, during and after funding.", "Help when circumstances change."],
  },
];

// Source: services page (title + summary verbatim); detail lists expand on the summary.
export const services: {
  id: string;
  title: string;
  summary: string;
  icon: IconName;
  intro: string;
  forWho: string[];
  howWeHelp: string[];
}[] = [
  {
    id: "money-lending",
    title: "Money Lending (Loan)",
    icon: "handCoins",
    summary: "Flexible and transparent loan options to support personal and business growth.",
    intro: "Whether you need working capital, funds to expand, or support with an unexpected expense, our loan options are structured around your purpose and your ability to repay.",
    forWho: ["Businesses financing growth, inventory or working capital", "Individuals managing planned or unexpected expenses", "Clients who value clear, written terms"],
    howWeHelp: ["Understanding the purpose and amount you need", "Agreeing a tenor and repayment plan that fits your cash flow", "Setting out all terms and costs before you commit", "Supporting you throughout the life of the loan"],
  },
  {
    id: "fund-raising",
    title: "Fund Raising",
    icon: "rocket",
    summary: "Strategic assistance in securing the capital you need to power your projects and ventures.",
    intro: "Raising capital takes preparation. We help you present your project clearly and approach funding with a structure that suits it.",
    forWho: ["Businesses planning expansion or new projects", "Ventures preparing to raise capital", "Project sponsors who need a funding strategy"],
    howWeHelp: ["Assessing how much capital you need and why", "Helping you prepare the information funders look for", "Advising on suitable funding structures", "Supporting you through to close"],
  },
  {
    id: "fund-management",
    title: "Fund Management",
    icon: "lineChart",
    summary: "Expert management of your funds to maximize returns and achieve financial goals.",
    intro: "Put your money to work with a team that manages funds with diligence and keeps you informed about how they are performing.",
    forWho: ["Individuals looking to grow their savings", "Businesses with funds to place", "Investors who want regular, clear reporting"],
    howWeHelp: ["Agreeing your goals, tenor and expectations up front", "Documenting the terms of every placement", "Keeping you updated on your investment", "Clear arrangements at maturity"],
  },
  {
    id: "business-advisory",
    title: "Business Advisory Services",
    icon: "briefcase",
    summary: "Professional guidance to help businesses thrive and make informed financial decisions.",
    intro: "Good decisions start with good information. We work alongside business owners to bring clarity to financial choices.",
    forWho: ["Owners planning growth or restructuring", "Businesses preparing for financing", "Teams that want an independent financial perspective"],
    howWeHelp: ["Reviewing your current financial position", "Identifying options and their trade-offs", "Helping you plan cash flow and funding", "Practical recommendations you can act on"],
  },
];

// Indicative client journey (expanded copy). TODO(content): confirm the steps match Avanti's actual process.
export const journey: { title: string; description: string }[] = [
  { title: "Get in touch", description: "Call, email or send an enquiry telling us what you need." },
  { title: "Understand your needs", description: "We discuss your goals and the right service for you." },
  { title: "Documentation & review", description: "Share the information we need; we review it carefully." },
  { title: "Clear offer", description: "You receive written terms with every cost set out." },
  { title: "Funding & ongoing support", description: "Once agreed, we deliver — and stay with you throughout." },
];

// Source: refund_returns page (terms summarised faithfully).
export const refundPolicy: { title: string; body: string[] }[] = [
  {
    title: "Loan repayments",
    body: [
      "Payments made toward loan repayments are final and non-refundable. Any overpayment or errors in repayment will be reviewed and adjusted accordingly. Clients are advised to double-check repayment details to avoid discrepancies.",
    ],
  },
  {
    title: "Fund management services",
    body: [
      "Refunds for fund management fees will only be considered if services were not rendered as agreed upon in the contract, and a formal request for a refund is submitted within seven (7) business days of the payment date.",
      "Each case will be assessed individually, and refunds will be processed based on the terms of the agreement.",
    ],
  },
  {
    title: "Business advisory services",
    body: [
      "Fees for business advisory services are non-refundable once the consultation or service has been provided. In cases of cancellation before the service delivery, clients may request a refund, which will be subject to administrative deductions.",
    ],
  },
  {
    title: "Fundraising services",
    body: [
      "Payments made for fundraising services are non-refundable unless the service was not initiated or completed as per the terms of the agreement. Requests for refunds must be made in writing within seven (7) business days of payment.",
    ],
  },
  { title: "Refund processing", body: ["Approved refunds will be processed within 14 business days and will be credited through the original payment method unless otherwise agreed."] },
  { title: "Dispute resolution", body: ["In case of disputes regarding payments, clients are encouraged to contact our customer service team for prompt resolution."] },
];

// FAQs: answers use only facts stated on the current site.
export const faqs: { q: string; a: string }[] = [
  { q: "What services does Avanti Capital offer?", a: "We specialise in money lending (loans), fund raising, fund management and business advisory services." },
  { q: "Who can work with Avanti Capital?", a: "We serve both individuals and businesses — whether you're expanding a business, managing unexpected expenses or investing in your future." },
  { q: "Are there hidden fees?", a: "No. We're committed to transparency: no hidden fees and no confusing terms. Your terms are clear and straightforward before you commit." },
  { q: "How do I get started?", a: `Send us an enquiry, call ${company.phone} or email ${company.email}. A member of our team will guide you through the next steps.` },
  { q: "Can loan repayments be refunded?", a: "Loan repayments are final and non-refundable. If you overpay or a repayment error occurs, it will be reviewed and adjusted accordingly." },
  { q: "How long do approved refunds take?", a: "Approved refunds are processed within 14 business days and credited through the original payment method unless otherwise agreed." },
  { q: "Where are you located?", a: `Our office is at ${company.address}.` },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Why choose us", href: "/why-choose-us" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const portalUrl = process.env.NEXT_PUBLIC_PORTAL_URL ?? "";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001";
