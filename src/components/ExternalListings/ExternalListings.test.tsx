import { renderToStaticMarkup } from "react-dom/server";
import type { ElementType, ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import ListingsPage from "@/app/listings/page";
import { PromoPage } from "@/components/PromoPage/PromoPage";
import clawHubAudit from "@/lib/__fixtures__/clawhub-audit-1.0.2.json";
import { MCP_REGISTRY_LINKS, PUBLIC_LINKS } from "@/lib/product-data";

vi.mock("@/components/AskAI/AskAIPanel", () => ({
  AskAIPanel: () => <div data-testid="ask-ai" />,
}));

vi.mock("@/components/CopyableCode/CopyableCode", () => ({
  CopyableCode: ({ value }: { value: string }) => <code>{value}</code>,
}));

vi.mock("@/components/GravityUI/GravityUI", () => ({
  Button: ({ children, href }: { children: ReactNode; href?: string }) =>
    href ? <a href={href}>{children}</a> : <button>{children}</button>,
  Card: ({ children, className }: { children: ReactNode; className?: string }) => (
    <div className={className}>{children}</div>
  ),
  Container: ({
    as: Component = "div",
    children,
    className,
  }: {
    as?: ElementType;
    children: ReactNode;
    className?: string;
  }) => <Component className={className}>{children}</Component>,
  Text: ({
    as: Component = "span",
    children,
    className,
  }: {
    as?: ElementType;
    children: ReactNode;
    className?: string;
  }) => <Component className={className}>{children}</Component>,
}));

describe("homepage and external listing pages", () => {
  it("uses a neutral local target badge instead of the official YDB wordmark", () => {
    const html = renderToStaticMarkup(<PromoPage />);

    expect(html).toContain("0.21.0 · 40 tools");
    expect(html).toContain("Local YDB target");
    expect(html).toContain("Docker target stays on your machine");
    expect(html).not.toContain("/assets/ydb-icon.svg");
    expect(html).not.toContain('alt="YDB"');
  });

  it("links to the toolkit documentation on Context7 from Guides", () => {
    const html = renderToStaticMarkup(<PromoPage />);
    const guides = html.split('<section id="guides"')[1].split("</section>")[0];

    expect(guides).toContain('href="https://context7.com/astandrik/local-ydb-toolkit"');
    expect(guides).toContain("Context7 docs");
  });

  it("shows a single Serverdex card with a followed link on both pages", () => {
    for (const Page of [PromoPage, ListingsPage]) {
      const html = renderToStaticMarkup(<Page />);
      const href = `href="${PUBLIC_LINKS.serverdex}"`;
      const cards = html.split('data-listing-id="serverdex"');

      expect(cards).toHaveLength(2);
      const card = cards[1].split("</article>")[0];
      expect(card).toContain("<h3>Serverdex</h3>");
      expect(card).toContain('<time dateTime="2026-12-24">2026-12-24</time>');
      expect(card).toContain(href);
      expect(card).not.toMatch(/\b(nofollow|sponsored|ugc)\b/i);
      expect(html.split(href)).toHaveLength(2);
    }
  });

  it("renders declarative topology and pull-progress workflow copy", () => {
    const html = renderToStaticMarkup(<PromoPage />);

    expect(html).toContain("dynamicNodeCount");
    expect(html).toContain("one-off nodes");
    expect(html).toContain("local_ydb_compact_vdisk");
    expect(html).toContain("0-99 while running");
    expect(html).toContain("not byte progress");
  });

  it("renders four compatible install cards including the repository Agent Plugin", () => {
    const html = renderToStaticMarkup(<PromoPage />);

    expect(html.match(/class="install-card"/g)).toHaveLength(4);
    expect(html).toContain("MCP server via npx");
    expect(html).toContain("Codex skill");
    expect(html).toContain("GitHub Action");
    expect(html).toContain("Codex Agent Plugin (repo marketplace)");
    expect(html).toContain(
      "codex plugin marketplace add astandrik/local-ydb-toolkit --ref main\n" +
        "codex plugin add local-ydb-toolkit@local-ydb-toolkit",
    );
    expect(html).toContain("0.1.11");
    expect(html).toContain("Node.js 20.19+");
    expect(html).toContain("absolute configPath");
    expect(html).not.toContain(
      "available in the public OpenAI marketplace",
    );
  });

  it("renders exactly four useful featured cards and the full-catalog CTA", () => {
    const html = renderToStaticMarkup(<PromoPage />);

    expect(html.match(/data-listing-id=/g)).toHaveLength(4);
    for (const label of [
      "Official MCP Registry",
      "ModelScope MCP Plaza",
      "mcpindex.ai",
      "Serverdex",
    ]) {
      expect(html).toContain(`>${label}</h3>`);
    }
    expect(html).not.toContain(">Enterprise DNA</h3>");
    expect(html).not.toContain(">Gilde</h3>");
    expect(html).not.toContain(">MCP Conformance Census</h3>");
    expect(html).toContain("Useful for");
    expect(html).toContain("Confirmed");
    expect(html).toContain("Limitations");
    expect(html).toContain('href="/listings"');
    expect(html).toContain("View all listings and verification notes");
    expect(html).not.toContain("unverified accuracy");
    expect(html).not.toContain("automated source");
  });

  it("renders every retained listing exactly once in five purpose groups", () => {
    const html = renderToStaticMarkup(<ListingsPage />);

    expect(html.match(/data-listing-id=/g)).toHaveLength(35);
    const clawHubCard = html.split('data-listing-id="clawhub"')[1].split("</article>")[0];
    expect(clawHubCard).toContain(`href="${PUBLIC_LINKS.clawHub}"`);
    expect(clawHubCard).toContain(`href="${PUBLIC_LINKS.clawHubAudit}"`);
    expect(clawHubCard).toContain("Read security audit");
    expect(clawHubCard).toContain(`skill version ${clawHubAudit.version}`);
    expect(clawHubCard).toContain("Outcome: Review");
    expect(clawHubCard).toContain("card shows Pass");
    expect(clawHubCard).toContain("Critical hardcoded-secret finding");
    expect(clawHubCard).toContain(clawHubAudit.auditTime);
    expect(clawHubCard).toContain(clawHubAudit.skillspector.recommendation);
    expect(clawHubCard).toContain(clawHubAudit.skillspector.severity);
    expect(clawHubCard).toContain(`VirusTotal reports ${clawHubAudit.virustotal.status}`);
    expect(clawHubCard).toContain(`${clawHubAudit.skillspector.exportedFindings} of ${clawHubAudit.skillspector.reportedFindings} reported finding descriptions`);
    expect(clawHubCard).not.toContain("results are absent");
    expect(clawHubCard).toContain("requires verified root-password rotation");
    expect(clawHubCard).not.toContain("does not explicitly require rotating");
    expect(clawHubCard).toContain('<time dateTime="2026-10-06">2026-10-06</time>');
    for (const listing of MCP_REGISTRY_LINKS) {
      expect(html.split(`data-listing-id="${listing.id}"`)).toHaveLength(2);
      expect(html).toContain(`href="${listing.href.replaceAll("&", "&amp;")}"`);
    }
    for (const listing of MCP_REGISTRY_LINKS.filter(({ id }) =>
      ["tashan", "roninforge"].includes(id),
    )) {
      const card = html.split(`data-listing-id="${listing.id}"`)[1].split("</article>")[0];
      expect(card).toContain('<time dateTime="2026-09-14">2026-09-14</time>');
      for (const text of [...listing.confirmedClaims, ...listing.limitations]) {
        expect(card).toContain(text);
      }
    }
    for (const listing of MCP_REGISTRY_LINKS.filter(({ id }) =>
      ["gilde", "skillfoxx", "mcpnav", "agentrank"].includes(id),
    )) {
      const card = html.split(`data-listing-id="${listing.id}"`)[1].split("</article>")[0];
      expect(card).toContain(`<time dateTime="${listing.lastChecked}">${listing.lastChecked}</time>`);
      for (const text of [...listing.confirmedClaims, ...listing.limitations]) {
        expect(card).toContain(text);
      }
    }
    expect(html).toContain(">MCP Conformance Census</h3>");
    for (const heading of [
      "Identity",
      "Installation discovery",
      "Version metadata",
      "Change monitoring",
      "Independent analysis",
    ]) {
      expect(html).toContain(`>${heading}</h2>`);
    }
    expect(html).not.toContain("unverified accuracy");
    expect(html).not.toContain("automated source");
  });
});
