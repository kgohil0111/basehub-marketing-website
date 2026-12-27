import { ImageResponse } from "next/og";

import { home } from "@/content/home";
import { site } from "@/content/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#121113",
        color: "#c1c1c1",
      }}
    >
      <div style={{ display: "flex", fontSize: 36, color: "#e78a53" }}>{site.name}</div>
      <div style={{ display: "flex", fontSize: 68, lineHeight: 1.15 }}>
        {`${home.hero.title} ${home.hero.titleAccent}`}
      </div>
      <div style={{ display: "flex", fontSize: 28, color: "#969696" }}>{site.conceptLabel}</div>
    </div>,
    size,
  );
}
