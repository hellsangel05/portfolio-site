import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI & Automation | Voice AI and CRM Workflows",
  description: "Explore how Angel Gonzalez configured a voice receptionist for ADGO Studios and connected quote requests to a CRM for Aurora Pool & Spa.",
  alternates: { canonical: "/ai-automation" },
  openGraph: {
    type: "website",
    url: "/ai-automation",
    siteName: "Angel Gonzalez",
    title: "CRM, Voice AI & Workflow Implementation — Angel Gonzalez",
    description: "Lead intake, appointment scheduling, voice AI, CRM implementation, and connected business websites.",
    images: [{ url: "/media/automation/luna.jpg", alt: "Voice AI and connected customer intake work" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CRM, Voice AI & Workflow Implementation — Angel Gonzalez",
    description: "Lead intake, appointment scheduling, voice AI, CRM implementation, and connected business websites.",
    images: ["/media/automation/luna.jpg"],
  },
};

type SystemLink = { text: string; href: string };

const systems: {
  area: string;
  id?: string;
  title: string;
  detail: string;
  evidence: string[];
  image: { src: string; alt: string; caption: string };
  links: SystemLink[];
}[] = [
  {
    area: "Conversational AI",
    title: "Luna, ADGO’s AI receptionist",
    detail: "I configured and tested how Luna answers service questions, collects caller details and handles appointment requests. ADGO’s current setup starts with the free website offer. A caller who wants to speak to the team can schedule an intro call or leave a message. HighLevel is set to save a call summary on the contact record and alert the team.",
    evidence: ["GoHighLevel Voice AI", "Conversation testing", "Calendar integration", "Contact notes"],
    image: {
      src: "/media/automation/luna.jpg",
      alt: "Website chat assistants on adgostudios.com and the Aurora Pool & Spa site, with the Luna phone number from an ADGO ad",
      caption: "Website chat examples and an ADGO ad featuring Luna’s business line.",
    },
    links: [
      { text: "Explore sample calls", href: "#luna" },
      { text: "ADGO case study", href: "/work/adgo-studios" },
    ],
  },
  {
    area: "CRM and intake",
    id: "intake",
    title: "A quote request for Aurora Pool & Spa",
    detail: "I connected Aurora’s website form to its CRM so the team could review an inquiry, follow up and arrange an inspection. A quote request creates a lead. The customer still needs to agree on a time. The form gives customers separate choices for service updates and marketing texts, and they can request a quote without opting into either.",
    evidence: ["CRM configuration (GoHighLevel)", "Contact & lead management", "Lead capture forms", "SMS consent & opt-in", "Calendar / appointment booking", "Automated acknowledgments"],
    image: {
      src: "/media/automation/crm-intake.jpg",
      alt: "ADGO Studios quote form on desktop and Aurora Pool & Spa quote form on mobile, both with SMS consent options",
      caption: "ADGO’s desktop quote form and Aurora’s mobile form with separate text consent options.",
    },
    links: [
      { text: "Watch the Aurora walkthrough", href: "/work/aurora-pool-spa#walkthrough" },
      { text: "View the live quote form", href: "https://aurorapoolspa.com/contact/" },
    ],
  },
  {
    area: "Paid media",
    title: "Paid social advertising & campaign execution",
    detail: "Launched paid Facebook and Instagram advertising for ADGO Studios targeting businesses in the San Fernando Valley. Developed ad messaging and creatives, configured audience targeting, set up the campaign in Meta Ads Manager, and reviewed delivery. Each ad closes on one clear action, like requesting a quote or calling Luna.",
    evidence: ["Meta Ads Manager", "Facebook & Instagram advertising", "Ad creative development", "Audience targeting", "Campaign setup & delivery"],
    image: {
      src: "/media/automation/paid-social.jpg",
      alt: "Closing frames of three vertical ADGO Studios ads, each ending on a call to action",
      caption: "Closing frames from three vertical ADGO ads.",
    },
    links: [{ text: "Watch the ads", href: "/creative-ai" }],
  },
  {
    area: "Web and delivery",
    title: "Websites connected to business tools",
    detail: "Developed responsive websites and lead-capture experiences for ADGO Studios and Aurora Pool & Spa. Worked with Astro, Next.js, TypeScript, Cloudflare Workers, Vercel, form integration, technical SEO, Meta Pixel, and Google Search Console.",
    evidence: ["Next.js & Astro", "TypeScript / React", "Cloudflare Workers & Vercel", "Supabase / PostgreSQL", "Meta Pixel", "Search Console & SEO"],
    image: {
      src: "/media/automation/web-delivery.jpg",
      alt: "Aurora Pool & Spa photo journal on desktop and homepage on mobile",
      caption: "Aurora Pool & Spa: before-and-after project pages and the mobile homepage.",
    },
    links: [
      { text: "Aurora case study", href: "/work/aurora-pool-spa" },
      { text: "ADGO Studios case study", href: "/work/adgo-studios" },
    ],
  },
];

const scenarios = [
  {
    caller: "I’d like the free website. I don’t have a site yet.",
    response: "Luna asks for the caller’s name, business and email, then reads the email back. She lets the caller know the team will request a logo and photos by email.",
    check: "Skip the website question because the caller already answered it.",
  },
  {
    caller: "Can I talk to Angel about running ads?",
    response: "Luna offers a call through the ADGO Studios Intro Call calendar. If the caller prefers a message, she asks for a name, callback number and the reason for calling.",
    check: "Keep a callback request separate from a confirmed appointment.",
  },
  {
    caller: "¿Cuánto cuesta después de los primeros 14 días?",
    response: "Después de los 14 días gratis, el plan cuesta $297 al mes. Puedes cancelar cuando quieras y conservar tu página web.",
    check: "Stay in Spanish, explain the recurring price and make the cancellation terms clear.",
    spanish: true,
  },
];

const toolkit = [
  ["Campaigns & tracking", "Paid social advertising · Meta Ads Manager · Meta Pixel · audience targeting · campaign setup · ad creative"],
  ["Customer systems", "CRM implementation · lead forms · contact pipelines · appointment calendars · workflow automation · GoHighLevel"],
  ["AI & development", "Claude · ChatGPT · AI-assisted coding · prompt development · API integrations · JavaScript · TypeScript · Python"],
  ["Web & deployment", "Next.js · React · Astro · Supabase · PostgreSQL · Vercel · Cloudflare Workers · GitHub · technical SEO"],
];

function SystemLinkItem({ link }: { link: SystemLink }) {
  if (link.href.startsWith("/")) return <Link href={link.href}>{link.text}</Link>;
  if (link.href.startsWith("#")) return <a href={link.href}>{link.text}</a>;
  return <a href={link.href} target="_blank" rel="noopener noreferrer">{link.text}</a>;
}

export default function AutomationPage() {
  return (
    <main className="practice-page">
      <div className="section-shell practice-hero">
        <Link className="practice-back" href="/">Portfolio</Link>
        <p className="practice-kicker">AI & Automation</p>
        <h1>Voice AI and<br/><span>lead intake.</span></h1>
        <p className="practice-lead">I’m Angel Gonzalez, co-founder of ADGO Studios. I configured Luna, our AI phone receptionist, and connected a pool company’s quote form to its CRM. In both projects, I focused on getting the team enough information to follow up without making customers repeat themselves.</p>
        <div className="practice-hero-links">
          <a href="#luna">Explore three sample calls</a>
          <a href="#intake">See the Aurora workflow</a>
          <Link href="/resume">Résumé</Link>
        </div>
      </div>

      <section className="practice-contrast" id="luna" aria-labelledby="call-title" style={{ scrollMarginTop: "4rem" }}>
        <div className="section-shell practice-contrast-grid">
          <div>
            <p className="practice-kicker">Luna / ADGO Studios</p>
            <h2 id="call-title">How Luna handles a call</h2>
          </div>
          <div>
            <p>Open a sample request to see how Luna should respond and what I’d check. These are written examples. No calls, contact records or appointments are created.</p>
            <div style={{ marginTop: "1.5rem" }}>
              {scenarios.map(({ caller, response, check, spanish }) => (
                <details key={caller} style={{ borderTop: "1px solid #435877" }}>
                  <summary style={{ paddingBlock: "1.25rem", cursor: "pointer", color: "#eaf2ff", fontWeight: 650, lineHeight: 1.5 }}>
                    <span lang={spanish ? "es" : "en"}>“{caller}”</span>
                  </summary>
                  <p lang={spanish ? "es" : "en"} style={{ color: "#d1dced", lineHeight: 1.65 }}>{response}</p>
                  <p style={{ marginBlock: "1rem 1.5rem", color: "#b8cce7", lineHeight: 1.6 }}><strong style={{ color: "#8fb9ff" }}>Test point</strong> — {check}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <figure className="automation-hero-media section-shell" style={{ marginTop: "3rem" }}>
        <div className="automation-media">
          <Image src="/media/automation/journey.jpg" alt="adgostudios.com with the AI chat assistant open, beside the GoHighLevel booking calendar on mobile" fill priority sizes="(max-width: 1600px) 100vw, 1600px" />
        </div>
        <figcaption>ADGO’s website chat and the consultation calendar in GoHighLevel.</figcaption>
      </figure>

      <section className="practice-section section-shell" aria-labelledby="systems-title">
        <header className="practice-section-header"><p>Selected systems</p><h2 id="systems-title">What I implemented</h2></header>
        <div className="automation-systems">
          {systems.map((item) => (
            <article className="automation-system" id={item.id} style={{ scrollMarginTop: "6rem" }} key={item.title}>
              <figure>
                <div className="automation-media">
                  <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 900px) 100vw, 55vw" />
                </div>
                <figcaption>{item.image.caption}</figcaption>
              </figure>
              <div className="automation-system-copy">
                <p className="automation-area">{item.area}</p>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <ul className="practice-chips">{item.evidence.map((tech) => <li key={tech}>{tech}</li>)}</ul>
                <div className="practice-inline-links">{item.links.map((link) => <SystemLinkItem key={link.href} link={link} />)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="practice-section section-shell">
        <header className="practice-section-header"><p>Hands-on tools</p><h2>Technologies & platforms</h2></header>
        <div className="practice-tool-grid">{toolkit.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>

      <section className="practice-contact section-shell">
        <p>Web development / AI implementation / technical operations</p>
        <h2>Let&apos;s build something useful.</h2>
        <div><a className="button button-primary" href="mailto:adgpublishings@gmail.com">Email me</a><Link className="button button-secondary" href="/resume">Résumé</Link></div>
      </section>
    </main>
  );
}
