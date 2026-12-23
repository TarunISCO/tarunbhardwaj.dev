import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: I build AI that does the work.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "assets/fonts");
const font = (file: string) => readFile(join(fontDir, file));
const [sans, sansSemi, serif, serifItalic] = await Promise.all([
  font("Geist-Regular.ttf"),
  font("Geist-SemiBold.ttf"),
  font("InstrumentSerif-Regular.ttf"),
  font("InstrumentSerif-Italic.ttf"),
]);

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#f8f8f5",
          backgroundImage: "radial-gradient(#dcdcd6 1.4px, transparent 1.4px)",
          backgroundSize: "28px 28px",
          color: "#0f1218",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 600 }}>
            <div style={{ display: "flex", width: 36, height: 36, padding: 6, border: "4px solid #0f1218", borderRadius: 9 }}>
              <div style={{ flex: 1, background: "#2f5bff", borderRadius: 3 }} />
            </div>
            {site.handle}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 20px",
              border: "1px solid #e3e4e0",
              borderRadius: 999,
              background: "#ffffff",
              fontSize: 22,
              color: "#5d636f",
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 999, background: "#0c8f5d" }} />
            {site.status}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", fontFamily: "Instrument Serif", fontSize: 128, lineHeight: 0.95, letterSpacing: -2 }}>
          <span>I build AI that does the&nbsp;</span>
          <span style={{ textDecoration: "line-through", textDecorationColor: "#ff4d00", color: "#5d636f" }}>demo</span>
          <span>&nbsp;</span>
          <span style={{ fontStyle: "italic", color: "#d93f00" }}>work.</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontSize: 24, color: "#5d636f" }}>
          <div style={{ display: "flex", gap: 12 }}>
            <span style={{ color: "#0f1218", fontWeight: 600 }}>{site.name}</span>
            <span>{site.role}</span>
          </div>
          <span>{site.url.replace("https://", "")}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: sans, style: "normal", weight: 400 },
        { name: "Geist", data: sansSemi, style: "normal", weight: 600 },
        { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: serifItalic, style: "italic", weight: 400 },
      ],
    },
  );
}
