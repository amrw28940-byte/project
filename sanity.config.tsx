"use client";

import React from "react";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { documentInternationalization } from "@sanity/document-internationalization";
import { createPublishAndTranslateAction } from "./sanity/actions/PublishAndTranslateAction";
import { TranslateAction } from "./sanity/actions/TranslateAction";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schema } from "./sanity/schemaTypes";

function StudioLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "4px 8px" }}>
      <span
        style={{
          backgroundColor: "#10b981",
          color: "#022c22",
          fontWeight: 900,
          padding: "4px 10px",
          borderRadius: "8px",
          fontSize: "14px",
        }}
      >
        AMR SALEM
      </span>
      <span style={{ fontWeight: 800, color: "#10b981", fontSize: "15px" }}>
        لوحة تحكم المدونة والـ SEO
      </span>
    </div>
  );
}

function CustomStudioNavbar(props: any) {
  return (
    <div>
      <div
        dir="rtl"
        style={{
          backgroundColor: "#0f172a",
          borderBottom: "3px solid #10b981",
          padding: "10px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span
            style={{
              backgroundColor: "#059669",
              color: "#fff",
              padding: "4px 12px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: "bold",
            }}
          >
            استوديو م. عمرو محمد السيد الرقمي
          </span>
          <span style={{ fontSize: "14px", fontWeight: "bold", color: "#cbd5e1" }}>
            إدارة المقالات، الصور، وتصدر محركات البحث (SEO)
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <a
            href="/ar/blog"
            target="_blank"
            style={{
              backgroundColor: "#10b981",
              color: "#022c22",
              padding: "6px 14px",
              borderRadius: "8px",
              fontSize: "13px",
              fontWeight: 900,
              textDecoration: "none",
            }}
          >
            معاينة صفحة المدونة ↗
          </a>
          <a
            href="/ar"
            style={{
              backgroundColor: "#1e293b",
              color: "#ffffff",
              border: "1px solid #10b981",
              padding: "6px 14px",
              borderRadius: "8px",
              fontSize: "13px",
              fontWeight: "bold",
              textDecoration: "none",
            }}
          >
            العودة للموقع الرئيسي ←
          </a>
        </div>
      </div>
      {props.renderDefault(props)}
    </div>
  );
}

export default defineConfig({
  basePath: "/studio",
  name: "Amr_Salem_Digital_Studio_CMS",
  title: "لوحة تحكم مدونة م. عمرو سالم",
  projectId,
  dataset,
  schema,
  auth: { loginMethod: "token" },
  document: {
    actions: (prev, context) =>
      context.schemaType === "post"
        ? [...prev.map((action) => (action.action === "publish" ? createPublishAndTranslateAction(action) : action)), TranslateAction]
        : prev,
  },
  studio: {
    components: {
      logo: StudioLogo,
      navbar: CustomStudioNavbar,
    },
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("إدارة محتوى الموقع")
          .items([
            S.listItem()
              .title("📝 مقالات المدونة (Blog Posts)")
              .child(S.documentTypeList("post").title("جميع المقالات")),
            S.listItem()
              .title("🇸🇦 المقالات العربية (الأصل)")
              .child(
                S.documentTypeList("post")
                  .title("المقالات العربية")
                  .filter('_type == "post" && (!defined(language) || language == "ar")')
              ),
            S.listItem()
              .title("🌍 الترجمات")
              .child(
                S.documentTypeList("post")
                  .title("كل الترجمات")
                  .filter('_type == "post" && defined(language) && language != "ar"')
              ),
          ]),
    }),
    documentInternationalization({
      supportedLanguages: [
        { id: "ar", title: "العربية" },
        { id: "en", title: "English" },
        { id: "fr", title: "Français" },
        { id: "de", title: "Deutsch" },
        { id: "es", title: "Español" },
        { id: "it", title: "Italiano" },
        { id: "ru", title: "Русский" },
      ],
      schemaTypes: ["post"],
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});