import { describe, expect, it, vi } from "vitest";

import {
  buildAgentsMarkdown,
  buildApiDocsMarkdown,
  buildAuthMarkdown,
  buildBestToolsLocalYdbAiAgentsGuideMarkdown,
  buildCompareMarkdown,
  buildDiagnoseLocalYdbMcpGuideMarkdown,
  buildDevelopersMarkdown,
  buildGuidesIndexMarkdown,
  buildIndexMarkdown,
  buildLocalDatabaseDeploymentAutomationGuideMarkdown,
  buildLocalYdbMcpVsYdbMcpGuideMarkdown,
  buildLocalYdbCiGuideMarkdown,
  buildLocalYdbSqlGuideMarkdown,
  buildListingsMarkdown,
  buildLlmsFullText,
  buildLlmsText,
  buildMcpMarkdown,
  buildWebhooksMarkdown,
  buildYdbSchemaDdlMcpGuideMarkdown,
} from "@/lib/agent-markdown";
import clawHubAudit from "@/lib/__fixtures__/clawhub-audit-1.0.7.json";
import { MCP_REGISTRY_LINKS, PUBLIC_LINKS } from "@/lib/product-data";

describe("agent-readable markdown", () => {
  it("distinguishes viewer login from VDisk monitoring and explains failed removals", () => {
    for (const body of [buildAuthMarkdown(), buildLlmsText(), buildLlmsFullText()]) {
      expect(body).toContain("viewerGet");
      expect(body).toContain("HTTPS");
      expect(body).toContain("127.0.0.1");
      expect(body).toContain("::1");
      expect(body).toContain("ydb_session_id");
      expect(body).toContain("VDisk");
      expect(body).toContain("unencrypted HTTP");
    }
    const guide = buildLocalDatabaseDeploymentAutomationGuideMarkdown();
    expect(guide).toContain("port 0");
    expect(guide).toContain("nonempty node list");
    expect(guide).toContain("before retrying");
  });

  it("links to Context7 from the agent documentation indexes", () => {
    for (const body of [
      buildLlmsText(),
      buildLlmsFullText(),
      buildDevelopersMarkdown(),
      buildIndexMarkdown(),
    ]) {
      expect(body).toContain("[Context7 docs](https://context7.com/astandrik/local-ydb-toolkit)");
    }
  });

  it("publishes concise llms.txt discovery with canonical agent routes", () => {
    vi.stubEnv(
      "NEXT_PUBLIC_APP_URL",
      "https://local-ydb-toolkit.ydb-qdrant.tech",
    );

    const body = buildLlmsText();

    expect(body).toContain("# local-ydb-toolkit");
    expect(body).toContain("## Product overview");
    expect(body).toContain("## Use cases");
    expect(body).toContain("[OpenAPI JSON]");
    expect(body).toContain("[llms-full.txt]");
    expect(body).toContain("/openapi.json");
    expect(body).toContain("/mcp");
    expect(body).toContain("/agents.md");
    expect(body).toContain("/docs/api");
    expect(body).toContain("/docs/webhooks");
    expect(body).toContain("/guides");
    expect(body).toContain("@astandrik/local-ydb-mcp@latest");
    expect(body).toContain("0.21.1, 40 tools");
    expect(body).toContain("monitoringBaseUrl");
    expect(body).toContain(`[Security policy](${PUBLIC_LINKS.security})`);
    expect(body).toContain("confirm: true");
    expect(body).toContain("## Featured external listings");
    expect(body).not.toContain("[Enterprise DNA]");
    expect(body).toContain("[ModelScope MCP Plaza]");
    expect(body).not.toContain("[Gilde]");
    expect(body).toContain(
      "[mcpindex.ai](https://mcpindex.ai/server/io-github-astandrik-local-ydb-mcp)",
    );
    expect(body).not.toContain("[MCP Sentinel]");
    expect(body).not.toContain("[Timeahead MCPScore]");
    expect(body).toContain("Useful for:");
    expect(body).toContain("Confirmed:");
    expect(body).toContain("Limitations:");
    expect(body).toContain("Checked: 2026-08-21");
    expect(body).toContain("Tools section is empty");
    expect(body).toContain("description was screened on 2026-10-13");
    expect(body).toContain("not security attestations");
    expect(body).toContain("/listings.md");
    expect(body).not.toContain("claim available");
    expect(body).not.toContain("https://timeahead.in/mcp/claim/local-ydb-mcp");

    vi.unstubAllEnvs();
  });

  it("keeps expanded LLM context explicit about the ydb/ydb-mcp split", () => {
    const body = buildLlmsFullText();

    expect(body).toContain("Use local-ydb-toolkit");
    expect(body).toContain("Use ydb/ydb-mcp");
    expect(body).toContain("local_ydb_sql");
    expect(body).toContain("local_ydb_compact_vdisk");
    expect(body).toContain("planId");
    expect(body).toContain("plan-first");
    expect(body).toContain("remote promo MCP is read-only");
    expect(body).toContain("[Auth guide]");
    expect(body).toContain("[Guides index]");
    expect(body).toContain("## Featured external listings");
    expect(body).not.toContain("Timeahead MCPScore");
    expect(body).toContain("dated external observations");
    expect(body).toContain("/listings.md");
    expect(body).not.toContain("https://timeahead.in/mcp/claim/local-ydb-mcp");
    expect(body).toContain("```json");
    expect(body).toContain("LOCAL_YDB_TOOLKIT_CONFIG");
    expect(body).toContain("GET /docs/api");
    const authentication = body.split("## Authentication\n")[1]?.split("\n## ")[0];
    expect(authentication).toContain(
      "Set `LOCAL_YDB_TOOLKIT_CONFIG` to an absolute path",
    );
    expect(authentication).toContain("an absolute per-tool `configPath`");
    expect(authentication).toContain(
      "missing, unreadable, oversized, or invalid files fail closed",
    );
    expect(body).toContain(
      "codex plugin marketplace add astandrik/local-ydb-toolkit --ref main",
    );
    expect(body).toContain(
      "codex plugin add local-ydb-toolkit@local-ydb-toolkit",
    );
    expect(body).toContain("Node.js 20.19+");
    expect(body).toContain("absolute configPath");
    expect(body).toContain("plugin root");
    expect(body).toContain(`[Security policy](${PUBLIC_LINKS.security})`);
    expect(body).toContain("has not been published");
    expect(body).toContain(`[Security policy](${PUBLIC_LINKS.security})`);
    expect(body).not.toContain(
      "available in the public OpenAI marketplace",
    );
  });

  it("documents agent access without implying remote operational mutation", () => {
    const body = buildAgentsMarkdown();

    expect(body).toContain("## When to use local-ydb-toolkit");
    expect(body).toContain("## Agent instructions");
    expect(body).toContain("get_product_overview");
    expect(body).toContain("get_install_options");
    expect(body).toContain("list_local_ydb_workflows");
    expect(body).toContain("remote promo MCP is read-only");
    expect(body).toContain("## Repository Agent Plugin");
    expect(body).toContain(
      "codex plugin marketplace add astandrik/local-ydb-toolkit --ref main",
    );
    expect(body).toContain(
      "codex plugin add local-ydb-toolkit@local-ydb-toolkit",
    );
    expect(body).toContain("Node.js 20.19+");
    expect(body).toContain("has not been published");
    expect(body).not.toContain("remote bootstrap");
    expect(body).not.toContain(
      "available in the public OpenAI marketplace",
    );
  });

  it("documents developer resources and public JSON endpoints", () => {
    const body = buildDevelopersMarkdown();

    expect(body).toContain("/api/product");
    expect(body).toContain("/api/install-options");
    expect(body).toContain("/api/workflows");
    expect(body).toContain("/openapi.json");
    expect(body).toContain("/docs/api");
    expect(body).toContain("/docs/webhooks");
    expect(body).toContain("## Featured external listings");
    expect(body).not.toContain("PolicyLayer");
    expect(body).toContain("dated external observations");
    expect(body).toContain("/listings.md");
    expect(body).toContain(`[Security policy](${PUBLIC_LINKS.security})`);
  });

  it("publishes every audited listing exactly once in the full markdown catalog", () => {
    const body = buildListingsMarkdown();

    expect(body).toContain("# External listings and verification notes");
    expect(body).toContain("## Identity");
    expect(body).toContain("## Installation discovery");
    expect(body).toContain("## Version metadata");
    expect(body).toContain("## Change monitoring");
    expect(body).toContain("## Independent analysis");
    expect(body.match(/^### \[/gm)).toHaveLength(35);
    for (const listing of MCP_REGISTRY_LINKS) {
      expect(body.split(`### [${listing.label}](${listing.href})`)).toHaveLength(
        2,
      );
    }
    expect(body).toContain(
      `### [MCP Conformance Census](${PUBLIC_LINKS.mcpConformance})`,
    );
    expect(body).toContain("Checked: 2026-08-21");
    expect(body).toContain("does not classify as a failure");
    expect(body).toContain(`### [VerifyMCP](${PUBLIC_LINKS.verifyMcp})`);
    const clawHubCard = body.split(`### [ClawHub](${PUBLIC_LINKS.clawHub})`)[1].split("\n### ")[0];
    expect(clawHubCard).toContain(`skill version ${clawHubAudit.version}`);
    expect(clawHubCard).toContain(clawHubAudit.auditTime);
    expect(clawHubCard).toContain(clawHubAudit.outcome);
    expect(clawHubCard).toContain(`verification API returned ${clawHubAudit.decision}`);
    expect(clawHubCard).toContain(`returned ${clawHubAudit.skillspector.recommendation}`);
    expect(clawHubCard).toContain("9 of 9 files (100%)");
    expect(clawHubCard).toContain("0 findings");
    expect(clawHubCard).not.toContain("DO_NOT_INSTALL");
    expect(clawHubCard).toContain("TLS certificate verification");
    expect(clawHubCard).not.toMatch(/security\.status_not_clean|skips certificate verification|VirusTotal|hardcoded-secret/);
    expect(clawHubCard).toContain(`Checked: ${clawHubAudit.auditTime.slice(0, 10)}`);
    expect(clawHubCard).toContain(`[Security audit](${PUBLIC_LINKS.clawHubAudit})`);
    expect(body).toContain(
      `### [AgentPluginsDirectory.com](${PUBLIC_LINKS.agentPluginsDirectory})`,
    );
    for (const listing of MCP_REGISTRY_LINKS.filter(({ id }) =>
      ["tashan", "roninforge"].includes(id),
    )) {
      const card = body.split(`### [${listing.label}](${listing.href})`)[1].split("\n### ")[0];
      expect(card).toContain("Checked: 2026-09-14");
      for (const text of [...listing.confirmedClaims, ...listing.limitations]) {
        expect(card).toContain(text);
      }
    }
    for (const listing of MCP_REGISTRY_LINKS.filter(({ id }) =>
      ["gilde", "serverdex", "skillfoxx", "mcpnav", "agentrank"].includes(id),
    )) {
      const card = body.split(`### [${listing.label}](${listing.href})`)[1].split("\n### ")[0];
      expect(card).toContain(`Checked: ${listing.lastChecked}`);
      for (const text of [...listing.confirmedClaims, ...listing.limitations]) {
        expect(card).toContain(text);
      }
    }
    expect(body).not.toContain("automated source");
    expect(body).not.toContain("unverified accuracy");
  });

  it("keeps compact discovery pages limited to the four featured listings", () => {
    const pages = [
      buildLlmsText(),
      buildLlmsFullText(),
      buildIndexMarkdown(),
      buildDevelopersMarkdown(),
    ];

    for (const body of pages) {
      for (const listing of MCP_REGISTRY_LINKS) {
        const markdownLink = `[${listing.label}](${listing.href})`;

        if (listing.featured) {
          expect(body).toContain(markdownLink);
        } else {
          expect(body).not.toContain(markdownLink);
        }
      }
      expect(body).toContain("/listings.md");
    }
  });

  it("states auth boundaries for agents", () => {
    const body = buildAuthMarkdown();

    expect(body).toContain("Public promo read endpoints require no authentication");
    expect(body).toContain("local YDB credentials stay local");
    expect(body).toContain("OAuth is not part of v1");
    expect(body).toContain("## Agent Authentication");
    expect(body).toContain("## 1. Discover");
    expect(body).toContain("## 2. Pick a method");
    expect(body).toContain("## 3. Register");
    expect(body).toContain("## 4. Claim");
    expect(body).toContain("## 5. Use credential");
    expect(body).toContain("## 6. Errors");
    expect(body).toContain("## 7. Revocation");
    expect(body).toContain("LOCAL_YDB_TOOLKIT_CONFIG");
    expect(body).toContain("configPath");
    expect(body).toContain("absolute path");
    expect(body).toContain("fails closed");
    expect(body).toContain("missing, unreadable, oversized, or invalid");
    expect(body).toContain("Unset config path");
    expect(body).toContain("rootPasswordFile");
    expect(body).toContain("dynamicNodeAuthTokenFile");
  });

  it("states MCP safety boundaries", () => {
    const body = buildMcpMarkdown();

    expect(body).toContain("Read-only promo MCP");
    expect(body).toContain("Actual YDB operations stay in the local stdio MCP server");
    expect(body).toContain("confirm: true");
    expect(body).toContain(`[Security policy](${PUBLIC_LINKS.security})`);
  });

  it("builds markdown twins for homepage and topical pages", () => {
    const pages = [
      buildIndexMarkdown(),
      buildGuidesIndexMarkdown(),
      buildCompareMarkdown(),
      buildLocalYdbMcpVsYdbMcpGuideMarkdown(),
      buildLocalYdbSqlGuideMarkdown(),
      buildDiagnoseLocalYdbMcpGuideMarkdown(),
      buildYdbSchemaDdlMcpGuideMarkdown(),
      buildBestToolsLocalYdbAiAgentsGuideMarkdown(),
      buildLocalDatabaseDeploymentAutomationGuideMarkdown(),
      buildLocalYdbCiGuideMarkdown(),
      buildApiDocsMarkdown(),
      buildWebhooksMarkdown(),
    ];

    for (const body of pages) {
      expect(body.trimStart()).toMatch(/^# /);
      expect(body).toContain("local-ydb-toolkit");
    }

    expect(buildGuidesIndexMarkdown()).toContain(
      "/guides/local-ydb-mcp-vs-ydb-mcp",
    );
    expect(buildCompareMarkdown()).toContain("Liquibase");
    expect(buildLocalYdbMcpVsYdbMcpGuideMarkdown()).toContain(
      "ydb-platform/ydb-mcp",
    );
    expect(buildLocalYdbSqlGuideMarkdown()).toContain("SnapshotRO");
    expect(buildLocalYdbSqlGuideMarkdown()).toContain("plan and AST");
    expect(buildLocalYdbSqlGuideMarkdown()).toContain("exactly one NoTx");
    expect(buildLocalYdbSqlGuideMarkdown()).toContain("maxRows");
    expect(buildLocalYdbSqlGuideMarkdown()).toContain("maxOutputBytes");
    expect(buildDiagnoseLocalYdbMcpGuideMarkdown()).toContain(
      "local_ydb_healthcheck",
    );
    expect(buildDiagnoseLocalYdbMcpGuideMarkdown()).toContain(
      "optionResolution.effective",
    );
    expect(buildDiagnoseLocalYdbMcpGuideMarkdown()).toContain("warnings");
    expect(buildDiagnoseLocalYdbMcpGuideMarkdown()).toContain("compatibilityFallback");
    expect(buildYdbSchemaDdlMcpGuideMarkdown()).toContain(
      "local_ydb_generate_schema",
    );
    expect(buildBestToolsLocalYdbAiAgentsGuideMarkdown()).toContain(
      "ghcr.io/ydb-platform/local-ydb",
    );
    expect(buildLocalDatabaseDeploymentAutomationGuideMarkdown()).toContain(
      "local database deployment automation",
    );
    expect(buildLocalDatabaseDeploymentAutomationGuideMarkdown()).toContain(
      "dynamicNodeCount",
    );
    expect(buildLocalDatabaseDeploymentAutomationGuideMarkdown()).toContain(
      "one-off nodes",
    );
    expect(buildLocalDatabaseDeploymentAutomationGuideMarkdown()).toContain(
      "compatibility preflight",
    );
    expect(buildLocalDatabaseDeploymentAutomationGuideMarkdown()).toContain(
      "progressPercent",
    );
    expect(buildLocalDatabaseDeploymentAutomationGuideMarkdown()).toContain(
      "not byte progress",
    );
    expect(buildLocalYdbCiGuideMarkdown()).toContain(
      "astandrik/setup-local-ydb@v1",
    );
    expect(buildLocalYdbCiGuideMarkdown()).toContain("topology: root");
    expect(buildLocalYdbCiGuideMarkdown()).toContain("auth: true");
    expect(buildLocalYdbCiGuideMarkdown()).toContain("static-endpoint");
    expect(buildLocalYdbCiGuideMarkdown()).toContain("monitoring-url");
    expect(buildLocalYdbCiGuideMarkdown()).toContain("resolved-version");
    expect(buildLocalYdbCiGuideMarkdown()).toContain("password value");
    expect(buildApiDocsMarkdown()).toContain("GET /api/product");
    expect(buildWebhooksMarkdown()).toContain("Webhooks are not supported in v1");
  });
});
