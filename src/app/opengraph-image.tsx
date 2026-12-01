import { ImageResponse } from "next/og";

export const alt = "AZARK — Build What You Envision.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#071D16",
          padding: "72px",
          color: "#D6F7E8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              width: "46px",
              height: "46px",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "12px",
              border: "1px solid rgba(91,233,183,0.5)",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#5BE9B7",
              }}
            />
          </div>
          <div
            style={{
              fontSize: "26px",
              letterSpacing: "14px",
              color: "#D6F7E8",
            }}
          >
            AZARK
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "74px",
              lineHeight: 1.05,
              letterSpacing: "-2px",
              maxWidth: "900px",
            }}
          >
            Build What You Envision.
          </div>
          <div style={{ fontSize: "26px", color: "#5BE9B7" }}>
            Systems Engineer · AI Systems & Product Builder
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              height: "1px",
              width: "64px",
              backgroundColor: "rgba(91,233,183,0.6)",
            }}
          />
          <div
            style={{
              fontSize: "18px",
              letterSpacing: "6px",
              color: "rgba(214,247,232,0.45)",
            }}
          >
            FROM AWARENESS TO CREATION
          </div>
        </div>
      </div>
    ),
    size,
  );
}
