import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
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
          fontSize: 44,
          fontWeight: 900,
          border: "4px solid #010101",
          boxShadow: "inset -6px -6px 0 #FE2C55",
        }}
      >
        T
      </div>
    ),
    size,
  );
}
