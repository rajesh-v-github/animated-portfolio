import { ImageResponse } from "next/og";

import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background: "linear-gradient(135deg, #0B1120 0%, #0F172A 55%, #0B1120 100%)",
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
              background: "linear-gradient(135deg, #38BDF8, #06B6D4)",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "30px",
              fontWeight: 700,
              color: "#04121F",
            }}
          >
            {profile.initials}
          </div>
          <div
            style={{
              fontSize: "24px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#38BDF8",
            }}
          >
            Quality Assurance Portfolio
          </div>
        </div>

        <div style={{ marginTop: "44px", fontSize: "84px", fontWeight: 700, lineHeight: 1.05 }}>
          {profile.name}
        </div>
        <div style={{ marginTop: "18px", fontSize: "40px", color: "#CBD5E1" }}>
          {profile.title}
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
          <span>{profile.yearsOfExperience}+ Years</span>
          <span>·</span>
          <span>Insurance</span>
          <span>·</span>
          <span>Production Validation</span>
          <span>·</span>
          <span>{profile.location}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
