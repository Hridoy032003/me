import { education, experience, profile, projects, services, siteUrl, skills } from "@/data/portfolio";

// schema.org JSON-LD so search engines can tie the name "Hridoy" to this site
export function StructuredData() {
  const personId = `${siteUrl}/#person`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: profile.name,
        alternateName: ["Hridoy", "hridoy.biz"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        url: siteUrl,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: "Hridoy",
        url: siteUrl,
        jobTitle: profile.role,
        description: profile.about,
        address: { "@type": "PostalAddress", addressLocality: "Surat", addressCountry: "IN" },
        worksFor: experience
          .filter((job) => job.period.includes("Present"))
          .map((job) => ({ "@type": "Organization", name: job.company })),
        alumniOf: { "@type": "CollegeOrUniversity", name: education[0].school },
        knowsAbout: skills.flatMap((s) => s.items),
        makesOffer: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.text },
        })),
        sameAs: Object.values(profile.socials),
      },
      ...projects
        .filter((p) => p.live)
        .map((p) => ({
          "@type": "CreativeWork",
          name: p.title,
          description: p.summary,
          url: p.product ?? p.live,
          creator: { "@id": personId },
        })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
