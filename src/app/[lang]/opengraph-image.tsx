import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export const alt = "KAHFI SN — Logiciels sur mesure à Dakar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(isLocale(lang) ? lang : "fr");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#0b0f0c",
        padding: "72px 80px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "72px",
            height: "72px",
            backgroundColor: "#3fd62b",
            color: "#0b0f0c",
            fontSize: "40px",
            fontWeight: 700,
          }}
        >
          K
        </div>
        <div
          style={{
            fontSize: "34px",
            fontWeight: 700,
            color: "#f5f7fa",
            letterSpacing: "2px",
          }}
        >
          KAHFI SN
        </div>
      </div>
      <div
        style={{
          fontSize: "62px",
          lineHeight: 1.12,
          fontWeight: 700,
          color: "#f5f7fa",
          maxWidth: "960px",
        }}
      >
        {dict.meta.slogan}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          fontSize: "26px",
          color: "#c9c7bc",
        }}
      >
        <span>{dict.meta.description}</span>
        <span style={{ color: "#3fd62b", fontWeight: 700, marginLeft: "40px" }}>
          kahfisn.net
        </span>
      </div>
    </div>,
    size,
  );
}
