import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { brand } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const logo = await readFile(join(process.cwd(), "public/images/logo.png"));
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", alignItems: "center",
      justifyContent: "center", background: "linear-gradient(135deg, #090b14, #51239a)",
    }}>
      <div style={{ display: "flex", backgroundColor: "white", padding: 32, borderRadius: 48 }}>
        {/* ImageResponse renders image bytes directly. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img width={900} height={300} alt={brand} src={"data:image/png;base64," + logo.toString("base64")} />
      </div>
    </div>,
    { width: 1200, height: 630 }
  );
}
