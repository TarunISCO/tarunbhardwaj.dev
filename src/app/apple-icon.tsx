import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#f8f8f5" }}>
        <div style={{ display: "flex", width: 112, height: 112, padding: 18, border: "12px solid #0f1218", borderRadius: 28 }}>
          <div style={{ flex: 1, background: "#2f5bff", borderRadius: 10 }} />
        </div>
      </div>
    ),
    size,
  );
}
