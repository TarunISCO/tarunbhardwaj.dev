import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Same mark as the header logo.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0f1218", borderRadius: 7, padding: 7 }}>
        <div style={{ flex: 1, background: "#2f5bff", borderRadius: 3 }} />
      </div>
    ),
    size,
  );
}
