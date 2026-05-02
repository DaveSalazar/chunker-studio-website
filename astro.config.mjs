// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { visit } from "unist-util-visit";

// `base` is the URL prefix the site is served from. The deploy workflow
// sets ASTRO_BASE=/chunker-studio-website/ so the GH Pages subpath lines
// up. Drop the env var (or unset it) once a custom domain is wired.
const BASE = process.env.ASTRO_BASE ?? "/";

// Markdown links written as `[text](/foo/)` should resolve to
// `${BASE}/foo/` in production. Astro/Starlight handle this for nav and
// pagination but not for user-written body links — so we walk the MDAST
// and prepend the base to absolute internal hrefs ourselves.
/** @type {() => import("unified").Plugin<[], import("mdast").Root>} */
const basePrefixInternalLinks = () => () => (tree) => {
  const base = BASE === "/" ? "" : BASE.replace(/\/$/, "");
  visit(tree, "link", (node) => {
    if (
      typeof node.url === "string" &&
      node.url.startsWith("/") &&
      !node.url.startsWith("//") &&
      !node.url.startsWith(base + "/")
    ) {
      node.url = base + node.url;
    }
  });
};

export default defineConfig({
  site: "https://davesalazar.github.io",
  base: BASE,
  markdown: {
    remarkPlugins: [basePrefixInternalLinks()],
  },
  integrations: [
    starlight({
      title: "Chunker Studio",
      description:
        "Desktop tool for inspecting and tuning document chunking pipelines.",
      logo: {
        src: "./src/assets/logo.png",
        replacesTitle: true,
      },
      favicon: "/favicon.svg",
      social: {
        github: "https://github.com/DaveSalazar/chunker-studio",
      },
      editLink: {
        baseUrl:
          "https://github.com/DaveSalazar/chunker-studio-website/edit/main/",
      },
      // English at the root (no /en/ prefix); Spanish at /es/.
      // Starlight serves the language switcher in the navbar automatically.
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        es: { label: "Español", lang: "es" },
      },
      sidebar: [
        {
          label: "Welcome",
          translations: { es: "Bienvenida" },
          link: "/",
        },
        {
          label: "Getting started",
          translations: { es: "Primeros pasos" },
          items: [
            {
              label: "Installation",
              translations: { es: "Instalación" },
              link: "/getting-started/installation/",
            },
            {
              label: "First document",
              translations: { es: "Tu primer documento" },
              link: "/getting-started/first-document/",
            },
            {
              label: "Interface tour",
              translations: { es: "Recorrido por la interfaz" },
              link: "/getting-started/interface-tour/",
            },
          ],
        },
        {
          label: "Parsing",
          translations: { es: "Análisis de documentos" },
          items: [
            {
              label: "Overview",
              translations: { es: "Resumen" },
              link: "/parsing/",
            },
            { label: "PDFs", link: "/parsing/pdf/" },
            {
              label: "Word & text files",
              translations: { es: "Word y archivos de texto" },
              link: "/parsing/word-and-text/",
            },
          ],
        },
        {
          label: "Chunking",
          translations: { es: "Segmentación" },
          items: [
            {
              label: "Pipeline overview",
              translations: { es: "Resumen del pipeline" },
              link: "/chunking/",
            },
            {
              label: "Normalization",
              translations: { es: "Normalización" },
              link: "/chunking/normalization/",
            },
            {
              label: "Article-aware splitting",
              translations: { es: "Segmentación por artículo" },
              link: "/chunking/article-aware/",
            },
            {
              label: "Paragraph fallback",
              translations: { es: "Modo párrafo (alterno)" },
              link: "/chunking/paragraph-fallback/",
            },
            {
              label: "Settings",
              translations: { es: "Ajustes" },
              link: "/chunking/settings/",
            },
            {
              label: "Manual editing",
              translations: { es: "Edición manual" },
              link: "/chunking/manual-editing/",
            },
          ],
        },
        {
          label: "Embedding",
          translations: { es: "Embeddings" },
          items: [
            {
              label: "Provider contract",
              translations: { es: "Contrato del proveedor" },
              link: "/embedding/",
            },
            { label: "OpenAI", link: "/embedding/openai/" },
            { label: "Ollama", link: "/embedding/ollama/" },
          ],
        },
        {
          label: "Ingestion",
          translations: { es: "Ingesta" },
          items: [
            {
              label: "Two-phase flow",
              translations: { es: "Flujo en dos fases" },
              link: "/ingestion/",
            },
            {
              label: "Schema profiles",
              translations: { es: "Perfiles de esquema" },
              link: "/ingestion/schema-profiles/",
            },
          ],
        },
        {
          label: "Storage",
          translations: { es: "Almacenamiento" },
          items: [
            {
              label: "Session cache",
              translations: { es: "Caché de sesión" },
              link: "/storage/session-cache/",
            },
            {
              label: "pgvector corpus",
              translations: { es: "Corpus pgvector" },
              link: "/storage/pgvector-corpus/",
            },
          ],
        },
        {
          label: "Reference",
          translations: { es: "Referencia" },
          items: [
            {
              label: "Settings glossary",
              translations: { es: "Glosario de ajustes" },
              link: "/reference/settings-glossary/",
            },
            {
              label: "FAQ",
              translations: { es: "Preguntas frecuentes" },
              link: "/reference/faq/",
            },
          ],
        },
      ],
    }),
  ],
});
