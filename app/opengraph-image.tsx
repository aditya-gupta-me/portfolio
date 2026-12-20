import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { SITE_URL } from "@/lib/site";

export const alt = profile.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const host = new URL(SITE_URL).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF9F7",
          padding: "72px 84px",
          color: "#0A0A0A",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            marginTop: "auto",
            marginBottom: "auto",
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 500,
              lineHeight: 1.35,
              color: "rgba(0, 0, 0, 0.72)",
              maxWidth: "920px",
            }}
          >
            {profile.tagline}
          </div>
        </div>

        <div
          style={{
            fontSize: 24,
            fontWeight: 500,
            color: "rgba(0, 0, 0, 0.55)",
          }}
        >
          {host}
        </div>
      </div>
    ),
    { ...size }
  );
}
