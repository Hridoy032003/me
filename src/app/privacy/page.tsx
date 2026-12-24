import type { Metadata } from "next";
import { CookieSettingsButton } from "@/components/CookieConsent";
import { profile, siteUrl } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${profile.name} collects, uses and protects your information on this website.`,
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    title: "What I collect",
    items: [
      "Details you send through a form or by email: your name, email address, phone number (optional), what you are interested in, and your message.",
      "Ad details: if you came from an ad, the tags in the link that show which ad it was. They are sent to me with your form.",
      "Usage data, only if you accept analytics cookies: pages you visit, clicks, your device and browser, IP address and approximate location. This may include recordings of how you use the site.",
      "Basic technical data, such as your IP address, that the hosting provider needs to deliver and protect the site.",
    ],
  },
  {
    title: "Why I use it",
    items: [
      "To reply to you and discuss your project.",
      "To see which pages and ads work, and to improve the site.",
      "To keep the site running and secure.",
    ],
  },
  {
    title: "Who handles it",
    items: [
      "Resend delivers the form messages to me by email.",
      "Google (Gmail) stores the emails I receive.",
      "PostHog provides analytics, if you accept cookies. It stores the data in the United States.",
      "Vercel hosts this website.",
      "These companies may process data outside your country. I do not sell your information.",
    ],
  },
  {
    title: "How long I keep it",
    items: [
      "I keep your messages for as long as I need them to reply, work with you or meet legal duties. You can ask me to delete them sooner.",
    ],
  },
  {
    title: "Your choices",
    items: [
      `You can ask to see, correct or delete your information by emailing ${profile.email}.`,
      "Depending on where you live, you may also have the right to object, or to complain to your data protection authority.",
      "You can use this site without accepting analytics cookies.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 sm:pt-40">
      <h1 className="display text-[clamp(2.8rem,8vw,7rem)]">
        Privacy <span className="serif text-accent">policy</span>
      </h1>
      <p className="mt-6 text-muted">Last updated: 24 December 2026</p>
      <div className="mt-12 max-w-3xl space-y-12">
        <p className="text-lg leading-relaxed">
          This policy explains what happens to your information when you use {new URL(siteUrl).host}. The site is run by {profile.name},{" "}
          {profile.location}.
        </p>
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-2xl font-semibold tracking-tight">{s.title}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted">
              {s.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Cookies</h2>
          <p className="mb-6 mt-4 leading-relaxed text-muted">
            PostHog uses cookies and browser storage to recognise repeat visits. They are used only if you accept. Your choice is saved in your
            browser, and you can change it at any time.
          </p>
          <CookieSettingsButton />
        </section>
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Contact</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Questions about your privacy? Email{" "}
            <a href={`mailto:${profile.email}`} className="text-foreground underline">{profile.email}</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
