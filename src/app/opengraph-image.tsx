import { ImageResponse } from "next/og";

import { getCurrentSite } from "@/lib/sites";

export const alt = "Portfolio — Open Graph preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const site = await getCurrentSite();
  const profile = site.profile;
  const isSiteB = site.id === "b";
  const initials = profile?.initials ?? "PB";
  const role = profile?.title ?? "Cinematic Portfolio";
  const detail =
    profile?.yearsOfExperience !== undefined
      ? `${profile.yearsOfExperience}+ Years`
      : "Independent Experience";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: isSiteB
            ? "linear-gradient(135deg, #050816 0%, #111C3A 55%, #050816 100%)"
            : "linear-gradient(135deg, #0B1120 0%, #0F172A 55%, #0B1120 100%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              width: "72px",
              height: "72px",
              borderRadius: "20px",
              background: isSiteB
                ? "linear-gradient(135deg, #22D3EE, #818CF8)"
                : "linear-gradient(135deg, #38BDF8, #06B6D4)",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "30px",
              fontWeight: 700,
              color: "#04121F",
            }}
          >
            {initials}
          </div>
          <div
            style={{
              fontSize: "24px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: isSiteB ? "#67E8F9" : "#38BDF8",
            }}
          >
            {isSiteB ? "Portfolio B" : "Quality Assurance Portfolio"}
          </div>
        </div>

        <div style={{ marginTop: "44px", fontSize: "84px", fontWeight: 700, lineHeight: 1.05 }}>
          {site.name}
        </div>
        <div style={{ marginTop: "18px", fontSize: "40px", color: "#CBD5E1" }}>
          {role}
        </div>

        <div
          style={{
            marginTop: "44px",
            display: "flex",
            gap: "16px",
            fontSize: "26px",
            color: "#94A3B8",
          }}
        >
          <span>{detail}</span>
          <span>·</span>
          <span>{isSiteB ? "New Visual Direction" : "Insurance"}</span>
          <span>·</span>
          <span>{isSiteB ? "Content Setup" : "Production Validation"}</span>
          {profile ? (
            <>
              <span>·</span>
              <span>{profile.location}</span>
            </>
          ) : null}
        </div>
      </div>
    ),
    { ...size },
  );
}
