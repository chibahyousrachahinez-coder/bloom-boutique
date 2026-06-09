import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Bloom Boutique — Fashion & Beauty";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #FDF2F4 0%, #FDF8F6 50%, #F4A6B8 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            width: 100,
            height: 100,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #F4A6B8, #E8879B)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 32,
            fontSize: 48,
            color: "white",
          }}
        >
          B
        </div>
        <h1
          style={{
            fontSize: 72,
            fontWeight: "bold",
            background: "linear-gradient(135deg, #F4A6B8, #C9956C)",
            backgroundClip: "text",
            color: "#E8879B",
            margin: 0,
          }}
        >
          Bloom Boutique
        </h1>
        <p
          style={{
            fontSize: 28,
            color: "#6b6570",
            marginTop: 16,
            fontFamily: "sans-serif",
          }}
        >
          Fashion & Beauty
        </p>
      </div>
    ),
    { ...size }
  );
}
