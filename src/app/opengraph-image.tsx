import { ImageResponse } from "next/og";
import { profile, siteUrl } from "@/data/portfolio";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Preview card shown when the site is shared on social media and chat apps
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#111111",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#ff5b2e" }}>{new URL(siteUrl).host.replace("www.", "")}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 108 }}>{profile.name}</div>
          <div style={{ display: "flex", marginTop: 16, fontSize: 44, color: "#bbbbbb" }}>
            {profile.role} · {profile.location}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30 }}>React · Next.js · Node.js · SEO · Meta ads</div>
      </div>
    ),
    size,
  );
}
