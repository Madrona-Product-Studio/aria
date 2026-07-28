import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8f7f4",
          fontFamily: "system-ui, sans-serif",
          padding: "60px",
        }}
      >
        {/* Brand mark + name */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              backgroundColor: "#6366f1",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              fontWeight: 400,
              color: "#1f2937",
              letterSpacing: "-0.3px",
            }}
          >
            <span style={{ fontWeight: 700 }}>aria</span>
            <span>&nbsp;health</span>
          </div>
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: "72px",
            fontWeight: 700,
            color: "#111827",
            letterSpacing: "-2px",
            lineHeight: 1.15,
            textAlign: "center",
            maxWidth: "900px",
          }}
        >
          Your AI guide through menopause.
        </div>

        {/* URL */}
        <div
          style={{
            fontSize: "22px",
            color: "#6366f1",
            marginTop: "40px",
            fontWeight: 400,
            letterSpacing: "0.2px",
          }}
        >
          aria-health-mp.vercel.app
        </div>
      </div>
    )
  );
}
