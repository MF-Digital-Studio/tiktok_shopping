import { ImageResponse } from "next/og";

export const alt = "TikTok Shop Ajans";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#010101",
          color: "#FFFFFF",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ width: 28, height: 28, background: "#FE2C55" }} />
          <div style={{ width: 28, height: 28, background: "#25F4EE" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              background: "#25F4EE",
              color: "#010101",
              fontSize: 96,
              fontWeight: 900,
              padding: "8px 28px",
              boxShadow: "10px 10px 0 #FE2C55",
            }}
          >
            TikTok Shop
          </div>
          <div style={{ fontSize: 84, fontWeight: 900, marginTop: 36 }}>
            Marka mısın, creator mı?
          </div>
        </div>
        <div style={{ fontSize: 34, color: "#FFFFFFB3" }}>
          Başvurunu birkaç dakikada yap.
        </div>
      </div>
    ),
    size,
  );
}
