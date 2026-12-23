import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#25F4EE",
          color: "#010101",
          fontSize: 124,
          fontWeight: 900,
          border: "10px solid #010101",
          boxShadow: "inset -16px -16px 0 #FE2C55",
        }}
      >
        T
      </div>
    ),
    size,
  );
}
