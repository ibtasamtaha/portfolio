import { ImageResponse } from "next/og";

export const alt = "Ibtasam Taha — Full Stack Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(34, 211, 238, 0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.12), transparent 40%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.03em" }}>
            IBTASAM.
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.12)",
              backgroundColor: "rgba(17,17,19,0.9)",
              fontSize: 18,
              color: "#d4d4d8",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: "#10b981",
              }}
            />
            Open to Opportunities · Dhaka
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            Ibtasam Taha
          </div>
          <div style={{ fontSize: 30, color: "#22d3ee", fontWeight: 600 }}>
            Full Stack Software Engineer · TypeScript · Applied AI
          </div>
          <div style={{ fontSize: 22, color: "#a1a1aa", maxWidth: 860 }}>
            Next.js · Node.js · NestJS · PostgreSQL · Drizzle ORM · Redis · LangGraph · RAG · Docker
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 24,
            fontSize: 20,
            color: "#71717a",
          }}
        >
          <span>github.com/ibtasamtaha</span>
          <span>ibtesamtaha.codes</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
