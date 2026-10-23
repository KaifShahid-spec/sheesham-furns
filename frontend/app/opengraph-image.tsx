import { ImageResponse } from "next/og";

export const alt = "Sheesham Furns";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#FAF7F2",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 80,
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: "bold",
            color: "#8B5A2B",
            marginBottom: 20,
          }}
        >
          SHEESHAM FURNS
        </div>
        <div
          style={{
            fontSize: 36,
            color: "#6B6B6B",
          }}
        >
          Premium Solid Sheesham Wood Furniture
        </div>
      </div>
    ),
    { ...size }
  );
}