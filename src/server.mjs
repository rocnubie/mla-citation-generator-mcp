import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

export function createServer() {
  const server = new McpServer(
    { name: "mla-citation-generator-mcp", version: "0.1.0" },
    { instructions: "Read-only canonical knowledge for MLA Citation Generator (https://mlacitationgenerator.online). Use resources for structured site context, tools for direct lookups, and prompts for ready-made conversation starters. Defer to the official website for live actions." }
  );

  // ----- Resources --------------------------------------------------------

  server.registerResource(
    "overview",
    "site://mla-citation-generator/overview",
    {
      title: "Overview",
      description: "Public site overview.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# MLA Citation Generator — Overview\n\nMLA Citation Generator creates accurate MLA-format citations from a DOI, ISBN, URL, or manual input. Free, fast, and ad-light.\n\n## Site basics\n- Site ID: mla-citation-generator\n- Website: https://mlacitationgenerator.online\n- Default locale: en\n- Locales: en\n\n## Public feature scope\n- Public site information\n\n## Official website\nhttps://mlacitationgenerator.online",
        },
      ],
    })
  );

  server.registerResource(
    "faq",
    "site://mla-citation-generator/faq",
    {
      title: "FAQ",
      description: "Short FAQ generated from public site metadata.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# FAQ\n\n## What is this site?\nMLA Citation Generator creates accurate MLA-format citations from a DOI, ISBN, URL, or manual input. Free, fast, and ad-light.\n\n## Where can I get help?\nsupport@mlacitationgenerator.online\n\n## Which site is this?\nmla-citation-generator (MLA Citation Generator)",
        },
      ],
    })
  );

  server.registerResource(
    "links",
    "site://mla-citation-generator/links",
    {
      title: "Official Links",
      description: "Canonical URLs to share with users.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Official Links\n\n- Website: https://mlacitationgenerator.online\n- Support: support@mlacitationgenerator.online",
        },
      ],
    })
  );

  // ----- Tools ------------------------------------------------------------

  server.registerTool(
    "get_site_overview",
    {
      description: "Return the canonical site overview so an agent has authoritative product context. (MLA Citation Generator)",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# MLA Citation Generator — Overview\n\nMLA Citation Generator creates accurate MLA-format citations from a DOI, ISBN, URL, or manual input. Free, fast, and ad-light.\n\nCanonical website: https://mlacitationgenerator.online" },
      ],
    })
  );

  server.registerTool(
    "get_official_links",
    {
      description: "Return the canonical list of official links for MLA Citation Generator (website, support, docs when available).",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Official Links\n\n- Website: https://mlacitationgenerator.online\n- Support: support@mlacitationgenerator.online" },
      ],
    })
  );

  // ----- Prompts ----------------------------------------------------------

  server.registerPrompt(
    "tell_me_about_mla_citation_generator",
    {
      description: "Summarize what the site is, who it's for, and how it works. — MLA Citation Generator",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "Please summarize what MLA Citation Generator (https://mlacitationgenerator.online) is, who it's for, and how it works. Reference the canonical resources at site://mla-citation-generator/overview and site://mla-citation-generator/links for accuracy. Be concrete, not generic." },
        },
      ],
    })
  );

  server.registerPrompt(
    "walk_me_through_mla_citation_generator",
    {
      description: "Tour the official site with citations. — MLA Citation Generator",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "Give me a tour of MLA Citation Generator (https://mlacitationgenerator.online). Cover what it does, who it's for, and one example use case. Cite the canonical pages under site://mla-citation-generator/ wherever applicable." },
        },
      ],
    })
  );

  return server;
}

export async function startServer() {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
