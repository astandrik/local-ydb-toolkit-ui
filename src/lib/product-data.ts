export type InstallOptionId =
  | "mcp-npx"
  | "codex-skill"
  | "github-action"
  | "codex-plugin";

export type InstallOption = {
  id: InstallOptionId;
  label: string;
  audience: string;
  command: string;
  configSnippet: string;
  description: string;
};

export type Workflow = {
  id:
    | "diagnostics"
    | "query"
    | "bootstrap"
    | "dynamic-nodes"
    | "schema"
    | "auth"
    | "storage"
    | "backup"
    | "upgrade";
  title: string;
  description: string;
  tools: string[];
};

export type ProjectUsingLocalYdb = {
  href: string;
  label: string;
};

export type McpRegistryCategory =
  | "registry"
  | "directory"
  | "trust"
  | "audit"
  | "governance";

export type McpRegistrySourceType = "official" | "community" | "automated";

export type McpRegistryAccuracy =
  | "current"
  | "partial"
  | "stale"
  | "misleading"
  | "unverified";

export type McpListingPurpose =
  | "identity"
  | "installation-discovery"
  | "version-metadata"
  | "change-monitoring"
  | "independent-analysis";

export type McpRegistryLink = {
  id:
    | "official-mcp-registry"
    | "modelscope"
    | "gilde"
    | "mcpindex"
    | "serverdex"
    | "curated-mcp"
    | "glama"
    | "wmcp"
    | "mcp-sentinel"
    | "enterprise-dna"
    | "mcp-so"
    | "mcp-toplist"
    | "claude-code-marketplaces"
    | "lobehub"
    | "codeguilds"
    | "awesome-mcp"
    | "awesome-skills"
    | "skiln"
    | "policylayer"
    | "mcp-conformance"
    | "timeahead"
    | "pulse-mcp"
    | "mcp-store"
    | "unyly"
    | "manifold"
    | "forge"
    | "vibehackers"
    | "verifymcp"
    | "clawhub"
    | "agent-plugins-directory"
    | "tashan"
    | "roninforge"
    | "skillfoxx"
    | "mcpnav"
    | "agentrank";
  label: string;
  href: string;
  category: McpRegistryCategory;
  auditHref?: string;
  status: string;
  description: string;
  sourceType: McpRegistrySourceType;
  accuracy: McpRegistryAccuracy;
  lastChecked: string | null;
  note: string;
  purpose: McpListingPurpose;
  userValue: string;
  confirmedClaims: string[];
  limitations: string[];
  featured: boolean;
  includeInSameAs: boolean;
};

export type GuideLink = {
  id:
    | "mcp-split"
    | "diagnostics"
    | "sql"
    | "schema-ddl"
    | "ci"
    | "automation"
    | "tool-roundup";
  label: string;
  href: string;
  markdownHref: string;
  description: string;
};

export const PUBLIC_LINKS = {
  targetSite: "https://local-ydb-toolkit.ydb-qdrant.tech",
  github: "https://github.com/astandrik/local-ydb-toolkit",
  context7: "https://context7.com/astandrik/local-ydb-toolkit",
  serverdex: "https://serverdex.io/server/io-github-astandrik-local-ydb-mcp",
  security: "https://github.com/astandrik/local-ydb-toolkit/security/policy",
  npm: "https://www.npmjs.com/package/@astandrik/local-ydb-mcp",
  githubAction:
    "https://github.com/marketplace/actions/setup-local-ydb",
  officialYdbMcp: "https://github.com/ydb-platform/ydb-mcp",
  mcpRegistry:
    "https://github.com/astandrik/local-ydb-toolkit/blob/main/server.json",
  officialMcpRegistry:
    "https://registry.modelcontextprotocol.io/?q=io.github.astandrik%2Flocal-ydb-mcp",
  modelScope:
    "https://modelscope.cn/mcp/servers/astandrik/local-ydb-mcp",
  gilde:
    "https://github.com/bendyline/gilde/blob/main/data/community/toolsets/as/astandrik-local-ydb-mcp/manifest.json",
  mcpIndex:
    "https://mcpindex.ai/server/io-github-astandrik-local-ydb-mcp",
  glama: "https://glama.ai/mcp/servers/astandrik/local-ydb-toolkit",
  curatedMcp:
    "https://www.curatedmcp.com/marketplace/local-ydb-unofficial-mcp-server",
  lobeHub: "https://lobehub.com/mcp/astandrik-local-ydb-toolkit",
  awesomeMcpServers:
    "https://github.com/punkpeye/awesome-mcp-servers#databases",
  awesomeSkills:
    "https://www.awesomeskills.dev/en/skill/astandrik-local-ydb-toolkit",
  claudeCodeMarketplaces:
    "https://claudemarketplaces.com/mcp/io.github.astandrik/local-ydb-mcp",
  codeGuilds: "https://codeguilds.dev/packages/local-ydb-toolkit",
  enterpriseDna:
    "https://enterprisedna.co/directories/mcp/astandrik-local-ydb-toolkit/",
  mcpSentinel:
    "https://mcp-sentinelweb-production.up.railway.app/servers/astandrik-local-ydb-mcp",
  mcpSo: "https://mcp.so/server/local-ydb-mcp/astandrik",
  mcpToplist:
    "https://mcptoplist.com/server/io.github.astandrik%2Flocal-ydb-mcp",
  skiln: "https://skiln.co/mcp/mcp-io-github-astandrik-local-ydb-mcp",
  wmcp: "https://wmcp.sh/mcp/grade/npm%3A%40astandrik%2Flocal-ydb-mcp",
  policyLayer: "https://policylayer.com/tools/local-ydb",
  mcpConformance:
    "https://github.com/Ahmad-Faraj/mcp-conformance/blob/a4dceadd14c7a01ab255d822ca4fcfb2987dac57/data/release/probe_census.jsonl#L5699",
  timeaheadMcpScore: "https://timeahead.in/mcp/local-ydb-mcp",
  pulseMcp: "https://www.pulsemcp.com/servers/astandrik-local-ydb",
  mcpStore: "https://mcpstore.co/server/69eeaea69b1bda315bbc5a63",
  unyly: "https://unyly.org/mcp/astandrik-local-ydb-toolkit",
  manifold:
    "https://manifest.manifold.security/mcp-servers/mcp-registry/astandrik/local-ydb-mcp",
  forge:
    "https://forgeregistry.com/registry/io.github.astandrik%2Flocal-ydb-mcp",
  vibehackers: "https://vibehackers.io/mcp/local-ydb-mcp",
  verifyMcp:
    "https://verifymcp.io/servers/astandrik-local-ydb-mcp/astandrik-local-ydb-mcp",
  clawHub: "https://clawhub.ai/astandrik/skills/local-ydb",
  clawHubAudit: "https://clawhub.ai/astandrik/skills/local-ydb/security-audit",
  agentPluginsDirectory:
    "https://agentpluginsdirectory.com/plugins/local-ydb-toolkit",
  tashan: "https://tashan.sh/capability/pkg-astandrik-local-ydb-mcp",
  roninforge:
    "https://roninforge.org/data/state-of-mcp/servers/io.github.astandrik/local-ydb-mcp/",
  skillFoxx: "https://skillfoxx.ru/en/plugins/local-ydb-toolkit",
  mcpNav: "https://mcpnav.net/server/local-ydb-mcp/",
  agentRank: "https://agentrank-ai.com/tool/astandrik--local-ydb-toolkit/",
} as const;

export const PROJECTS_USING_LOCAL_YDB: ProjectUsingLocalYdb[] = [
  {
    href: "https://pets.ydb-qdrant.tech/",
    label: "Codex Pets",
  },
  {
    href: "https://gravity-ai.ydb-qdrant.tech/",
    label: "Gravity AI",
  },
  {
    href: "https://ydb-qdrant.tech/",
    label: "YDB Qdrant",
  },
];

const MCP_REGISTRY_REVIEW_DATE = "2026-08-21";
const CURRENT_TOOLKIT_VERSION = "0.21.0";

function reviewedRegistryLink(
  link: Omit<McpRegistryLink, "lastChecked" | "note"> & {
    lastChecked?: string;
  },
): McpRegistryLink {
  return {
    ...link,
    lastChecked: link.lastChecked ?? MCP_REGISTRY_REVIEW_DATE,
    note: link.limitations.join(" "),
  };
}

export const MCP_DIRECTORY_SNAPSHOT_WARNING =
  "Third-party directory scores, tool counts, and install metrics are external snapshots, often automated, not security attestations.";

export const MCP_LISTING_CONTEXT =
  "Canonical GitHub Release, npm, and Official MCP Registry records define the current release. The remaining pages are dated external observations; stale, misleading, unverified, or unavailable entries are retained for transparency and are not security attestations.";

export const MCP_LISTING_PURPOSES: ReadonlyArray<{
  id: McpListingPurpose;
  label: string;
  description: string;
}> = [
  {
    id: "identity",
    label: "Identity",
    description: "Confirm the published server ID, package, and canonical repository.",
  },
  {
    id: "installation-discovery",
    label: "Installation discovery",
    description: "Find client-oriented install examples and marketplace entry points.",
  },
  {
    id: "version-metadata",
    label: "Version metadata",
    description: "Compare release, package, and indexed tool-surface snapshots.",
  },
  {
    id: "change-monitoring",
    label: "Change monitoring",
    description: "Review observations about metadata changes between crawls.",
  },
  {
    id: "independent-analysis",
    label: "Independent analysis",
    description: "Inspect third-party capability, policy, and static-analysis reports with their limitations.",
  },
];

export const MCP_REGISTRY_LINKS: McpRegistryLink[] = [
  reviewedRegistryLink({
    id: "official-mcp-registry",
    label: "Official MCP Registry",
    href: PUBLIC_LINKS.officialMcpRegistry,
    category: "registry",
    status: "current canonical release metadata",
    description: "Canonical Registry record for the current published MCP server identity.",
    sourceType: "official",
    accuracy: "current",
    purpose: "identity",
    userValue: "Confirm the server ID, npm package, and canonical repository before installing.",
    confirmedClaims: [
      "The published server ID is io.github.astandrik/local-ydb-mcp.",
      `Version ${CURRENT_TOOLKIT_VERSION} points to @astandrik/local-ydb-mcp and the canonical GitHub repository.`,
    ],
    limitations: [
      "Registry publication confirms identity metadata; it does not verify runtime behavior or security.",
    ],
    featured: true,
    includeInSameAs: true,
    lastChecked: "2026-12-24",
  }),
  reviewedRegistryLink({
    id: "modelscope",
    label: "ModelScope MCP Plaza",
    href: PUBLIC_LINKS.modelScope,
    category: "directory",
    status: "marketplace listing",
    description: "Marketplace discovery page for Local YDB MCP installation guidance.",
    sourceType: "community",
    accuracy: "partial",
    purpose: "installation-discovery",
    userValue: "Find the marketplace installation entry and its npx stdio configuration.",
    confirmedClaims: [
      "The marketplace entry links the canonical repository and exposes an npx stdio configuration for @astandrik/local-ydb-mcp@latest.",
    ],
    limitations: [
      "The Tools section is empty, the release version is absent, and LOCAL_YDB_MCP_CONTENT_FORMAT is missing from the environment configuration.",
      "The page reports Verified=false and provides no independent runtime or security validation.",
    ],
    featured: true,
    includeInSameAs: true,
  }),
  reviewedRegistryLink({
    id: "gilde",
    label: "Gilde",
    href: PUBLIC_LINKS.gilde,
    category: "directory",
    status: "dated catalog snapshot of prior releases",
    description: "Versioned community manifest imported from the Official MCP Registry.",
    sourceType: "automated",
    accuracy: "partial",
    purpose: "version-metadata",
    userValue: "Inspect a versioned manifest with package integrity and runtime metadata.",
    confirmedClaims: [
      "Gilde lists manifests for 0.19.0 and 0.19.1. The latter records a release date of 2026-11-12.",
      "The 0.19.1 tarball SHA-256 matches the npm artifact.",
    ],
    limitations: [
      `The 0.19.1 manifest has an empty tools array and does not establish coverage of current version ${CURRENT_TOOLKIT_VERSION}.`,
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-12-24",
  }),
  reviewedRegistryLink({
    id: "mcpindex",
    label: "mcpindex.ai",
    href: PUBLIC_LINKS.mcpIndex,
    category: "directory",
    status: "stale registry and drift snapshot",
    description: "Older Registry metadata and description-drift observation for Local YDB MCP.",
    sourceType: "automated",
    accuracy: "stale",
    purpose: "change-monitoring",
    userValue: "Check install metadata and whether the public description changed between crawls.",
    confirmedClaims: [
      "The page shows version 0.19.1 and both LOCAL_YDB_TOOLKIT_CONFIG and LOCAL_YDB_MCP_CONTENT_FORMAT.",
      "The description was screened on 2026-10-13.",
    ],
    limitations: [
      "The directory marks its assessment as stale. It has not tested the running server.",
      "Quality and drift labels describe directory observations, not security findings.",
    ],
    featured: true,
    includeInSameAs: true,
    lastChecked: "2026-12-24",
  }),
  reviewedRegistryLink({
    id: "serverdex",
    label: "Serverdex",
    href: PUBLIC_LINKS.serverdex,
    category: "directory",
    status: "client setup examples for an earlier release",
    description: "Local YDB MCP installation examples for desktop clients and coding agents.",
    sourceType: "automated",
    accuracy: "stale",
    purpose: "installation-discovery",
    userValue: "Compare setup links for Cursor and VS Code with commands for Claude Code and Codex.",
    confirmedClaims: [
      "The examples run @astandrik/local-ydb-mcp@0.20.0 with npx and set LOCAL_YDB_MCP_CONTENT_FORMAT to json.",
      "The page links to the toolkit repository and the Official MCP Registry.",
    ],
    limitations: [
      "The examples pin an older release. npm and the Official MCP Registry already listed 0.21.0 when checked.",
      "The sample configuration omits the optional LOCAL_YDB_TOOLKIT_CONFIG path.",
    ],
    featured: true,
    includeInSameAs: true,
    lastChecked: "2026-12-24",
  }),
  reviewedRegistryLink({
    id: "curated-mcp",
    label: "CuratedMCP",
    href: PUBLIC_LINKS.curatedMcp,
    category: "trust",
    status: "marketplace install profile",
    description: "Marketplace profile with an npx command and canonical project links.",
    sourceType: "community",
    accuracy: "partial",
    purpose: "installation-discovery",
    userValue: "Copy a basic npx command and open the canonical repository.",
    confirmedClaims: [
      "The page exposes the canonical repository and a correct npx command for @astandrik/local-ydb-mcp.",
    ],
    limitations: [
      "Verified and Read/write are catalog classifications without an artifact version, scan date, or runtime methodology.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "glama",
    label: "Glama",
    href: PUBLIC_LINKS.glama,
    category: "trust",
    status: "capability summary",
    description: "Source-derived overview of the server's operational capabilities.",
    sourceType: "automated",
    accuracy: "partial",
    purpose: "independent-analysis",
    userValue: "Review a categorized overview of what the server can operate.",
    confirmedClaims: [
      "The mirrored README lists 40 tools including local_ydb_compact_vdisk and shows plugin 0.1.11 with MCP 0.21.0.",
    ],
    limitations: [
      "The README describes the release. It does not show which tools Glama has run.",
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-12-24",
  }),
  reviewedRegistryLink({
    id: "wmcp",
    label: "wmcp.sh",
    href: PUBLIC_LINKS.wmcp,
    category: "trust",
    status: "stale package analysis",
    description: "Static package analysis with a published grading rubric.",
    sourceType: "automated",
    accuracy: "stale",
    purpose: "version-metadata",
    userValue: "See which package version a third-party static analysis actually inspected.",
    confirmedClaims: [
      "The static scan of @astandrik/local-ydb-mcp 0.19.1 detected one tool in the source.",
    ],
    limitations: [
      `Its grade and download count do not describe the current ${CURRENT_TOOLKIT_VERSION} artifact.`,
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-12-24",
  }),
  reviewedRegistryLink({
    id: "mcp-sentinel",
    label: "MCP Sentinel",
    href: PUBLIC_LINKS.mcpSentinel,
    category: "audit",
    status: "unattested rules report",
    description: "Security-oriented rules report with per-rule methodology text.",
    sourceType: "automated",
    accuracy: "unverified",
    purpose: "independent-analysis",
    userValue: "Inspect which security rule families the service attempts to evaluate.",
    confirmedClaims: [
      "The visible page exposes named rule families, with most rules marked Not assessed.",
    ],
    limitations: [
      "No attestation is present, and the attestation API returns 404.",
      "The visible rule placeholders do not establish a current package security verdict.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "enterprise-dna",
    label: "Enterprise DNA",
    href: PUBLIC_LINKS.enterpriseDna,
    category: "directory",
    status: "older directory snapshot",
    description: "Directory snapshot with a package command and partial tool list.",
    sourceType: "automated",
    accuracy: "stale",
    purpose: "version-metadata",
    userValue: "Compare an older indexed snapshot with the current server surface.",
    confirmedClaims: ["The page links the canonical repository and names the npm package."],
    limitations: [
      "Its 2026-05-28 source snapshot lists only 20 tools and includes stale adoption metadata.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "mcp-so",
    label: "MCP.so",
    href: PUBLIC_LINKS.mcpSo,
    category: "directory",
    status: "install and tool profile",
    description: "Install configuration and browsable tool descriptions for the npm server.",
    sourceType: "community",
    accuracy: "partial",
    purpose: "installation-discovery",
    userValue: "Check the npx install command and browse the indexed tools.",
    confirmedClaims: [
      "The page links the canonical repository and uses @astandrik/local-ydb-mcp@latest.",
    ],
    limitations: [
      "The title lists 39 tools and the summary says 38. The catalog omits local_ydb_compact_vdisk.",
      "The page is not an independent runtime or security check.",
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-12-24",
  }),
  reviewedRegistryLink({
    id: "mcp-toplist",
    label: "MCP Toplist",
    href: PUBLIC_LINKS.mcpToplist,
    category: "directory",
    status: "version history through 0.20.0",
    description: "Tracked release history and install metadata for the official server ID.",
    sourceType: "automated",
    accuracy: "stale",
    purpose: "version-metadata",
    userValue: "Check publication dates for the official server ID.",
    confirmedClaims: [
      "The page links the canonical repository and lists 0.20.0 as published on 2026-12-23.",
    ],
    limitations: [
      "The version history did not yet include 0.21.0 when checked. The directory has not verified the tool list or operational behavior.",
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-12-24",
  }),
  reviewedRegistryLink({
    id: "claude-code-marketplaces",
    label: "Claude Code Marketplaces",
    href: PUBLIC_LINKS.claudeCodeMarketplaces,
    category: "directory",
    status: "client discovery profile",
    description: "Claude-focused marketplace summary of the local stdio server.",
    sourceType: "community",
    accuracy: "partial",
    purpose: "installation-discovery",
    userValue: "Discover the server from a Claude-oriented marketplace and follow its repository link.",
    confirmedClaims: [
      "The mirror uses the official Registry identity, canonical repository, and package pin 0.18.0.",
    ],
    limitations: [
      "The generated summary does not independently validate package contents, tools, or runtime behavior.",
      "Its relative Security link resolves against the marketplace domain instead of the canonical repository.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "lobehub",
    label: "LobeHub",
    href: PUBLIC_LINKS.lobeHub,
    category: "directory",
    status: "README-derived install profile",
    description: "Client discovery page with install paths and generated feature summaries.",
    sourceType: "automated",
    accuracy: "partial",
    purpose: "installation-discovery",
    userValue: "Find repository-based install instructions for Codex and other MCP clients.",
    confirmedClaims: [
      "The page links the canonical repository, uses @astandrik/local-ydb-mcp@latest, and reflects broad current capabilities.",
    ],
    limitations: [
      "The displayed 1.0.0 is not an MCP release version, and the content is README-derived without independent runtime evidence.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "codeguilds",
    label: "CodeGuilds",
    href: PUBLIC_LINKS.codeGuilds,
    category: "directory",
    status: "stale package snapshot",
    description: "Developer directory page that mirrors the project README.",
    sourceType: "automated",
    accuracy: "stale",
    purpose: "version-metadata",
    userValue: "Compare the directory's package snapshot with the canonical project.",
    confirmedClaims: ["The page identifies the canonical repository and project scope."],
    limitations: [
      "Its Versions section reports 0 and the page lists 38 tools, so it does not reflect the current release contract.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "awesome-mcp",
    label: "Awesome MCP Servers",
    href: PUBLIC_LINKS.awesomeMcpServers,
    category: "directory",
    status: "removed community list entry",
    description: "Historical discovery link to the community-maintained Databases category.",
    sourceType: "community",
    accuracy: "stale",
    purpose: "installation-discovery",
    userValue: "Retain the former discovery location as transparent history of the removed entry.",
    confirmedClaims: [
      "The upstream repository and its Databases section remain available.",
    ],
    limitations: [
      "The Local YDB entry is no longer present; this link is retained only as removal history, not current discovery or validation.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "awesome-skills",
    label: "Awesome Skills",
    href: PUBLIC_LINKS.awesomeSkills,
    category: "directory",
    status: "misclassified skill profile",
    description: "Agent-skill discovery page with a short project description.",
    sourceType: "automated",
    accuracy: "misleading",
    purpose: "installation-discovery",
    userValue: "Open a lightweight directory page for the companion local-ydb skill.",
    confirmedClaims: ["The page identifies local-ydb-toolkit and its Docker-based local-ydb purpose."],
    limitations: [
      "The main text describes an unrelated writing-style skill and leaves the entry in the wrong category.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "skiln",
    label: "Skiln",
    href: PUBLIC_LINKS.skiln,
    category: "directory",
    status: "registry-derived snapshot",
    description: "Official Registry-derived profile with community availability feedback.",
    sourceType: "automated",
    accuracy: "misleading",
    purpose: "version-metadata",
    userValue: "Confirm that Skiln indexed the official server identity and source repository.",
    confirmedClaims: [
      "The mirror names the exact server ID, repository, Official Registry source, and version 0.18.0.",
    ],
    limitations: [
      "Its install path proposes a repository clone and skills command rather than the canonical npm stdio configuration.",
      "The 100% working claim is based on one community vote and is not runtime or security validation.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "policylayer",
    label: "PolicyLayer",
    href: PUBLIC_LINKS.policyLayer,
    category: "governance",
    status: "capability policy profile",
    description: "Tool authority classification and suggested policy controls.",
    sourceType: "automated",
    accuracy: "partial",
    purpose: "independent-analysis",
    userValue: "Review which tools can read, write, execute, or delete before setting agent policy.",
    confirmedClaims: [
      "The page enumerates 39 tools classified as 4 destructive, 9 execute, 8 write, and 18 read.",
    ],
    limitations: [
      "The record is explicitly Unverified and no remote endpoint was probed.",
      "Grade F describes potential authority and blast radius; it does not prove a vulnerability and does not capture every plan-first confirmation guard.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "mcp-conformance",
    label: "MCP Conformance Census",
    href: PUBLIC_LINKS.mcpConformance,
    category: "audit",
    status: "execution-based conformance snapshot",
    description: "Sandboxed execution probe of the published npm MCP server.",
    sourceType: "automated",
    accuracy: "stale",
    purpose: "independent-analysis",
    userValue: "Inspect an independently executed MCP handshake and protocol checks.",
    confirmedClaims: [
      "The census launched @astandrik/local-ydb-mcp@0.14.1, completed the MCP handshake, and enumerated 38 tools.",
      "Initialize, ping, tool-list, schema validation, invalid-argument rejection, malformed-JSON survival, and stdout-purity checks passed.",
    ],
    limitations: [
      `The immutable snapshot covers version 0.14.1 rather than current version ${CURRENT_TOOLKIT_VERSION}; its protocol checks do not exercise operational tools against a configured local YDB target.`,
      "Its error-as-result outcome for an unknown tool is measured SDK behavior that the study explicitly does not classify as a failure.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "timeahead",
    label: "Timeahead MCPScore",
    href: PUBLIC_LINKS.timeaheadMcpScore,
    category: "directory",
    status: "unavailable listing",
    description: "Former repository activity and package-discovery snapshot.",
    sourceType: "automated",
    accuracy: "unverified",
    purpose: "version-metadata",
    userValue: "Retain the former listing URL and its current availability state for transparency.",
    confirmedClaims: ["The listing URL currently redirects to an empty /lander page."],
    limitations: [
      "Earlier score and package claims cannot be confirmed from the currently available page.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "pulse-mcp",
    label: "PulseMCP",
    href: PUBLIC_LINKS.pulseMcp,
    category: "directory",
    status: "server.json discovery profile",
    description: "Community directory record linking the maintainer, repository, and server.json metadata.",
    sourceType: "automated",
    accuracy: "partial",
    purpose: "version-metadata",
    userValue: "Open the indexed server.json identity and canonical repository from one page.",
    confirmedClaims: ["The page shows the exact server ID, maintainer, repository, and a server.json view."],
    limitations: [
      "The release version is not shown; traffic, popularity, download, and star figures are estimates or volatile snapshots.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "mcp-store",
    label: "MCP Store",
    href: PUBLIC_LINKS.mcpStore,
    category: "directory",
    status: "stale README mirror",
    description: "Repository discovery page with mirrored project documentation.",
    sourceType: "automated",
    accuracy: "stale",
    purpose: "installation-discovery",
    userValue: "Find the canonical repository and read its install documentation in the directory.",
    confirmedClaims: [
      "The mirrored README describes 39 tools and plugin 0.1.9 with MCP 0.19.1.",
    ],
    limitations: [
      "The plugin pin predates VDisk compaction. Check the repository for the current package.",
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-12-24",
  }),
  reviewedRegistryLink({
    id: "unyly",
    label: "Unyly",
    href: PUBLIC_LINKS.unyly,
    category: "directory",
    status: "unchecked README profile",
    description: "Client-oriented directory page with mirrored installation documentation.",
    sourceType: "automated",
    accuracy: "stale",
    purpose: "installation-discovery",
    userValue: "Review the repository's MCP and Codex installation paths from a client directory.",
    confirmedClaims: [
      "The page links the repository and lists 39 tools and plugin 0.1.9.",
    ],
    limitations: [
      "The mirrored documentation omits the VDisk compaction tool.",
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-12-24",
  }),
  reviewedRegistryLink({
    id: "manifold",
    label: "Manifold Manifest",
    href: PUBLIC_LINKS.manifold,
    category: "audit",
    status: "stale source scan",
    description: "Static manifest, lineage, and tool-surface analysis for an older server version.",
    sourceType: "automated",
    accuracy: "stale",
    purpose: "independent-analysis",
    userValue: "Inspect which source files and tools a third-party scanner analyzed.",
    confirmedClaims: [
      "The scan covers version 0.16.0, is dated 2026-08-16, and enumerates 39 tools.",
    ],
    limitations: [
      `High Risk and other scanner flags are policy signals, not confirmed vulnerabilities in current version ${CURRENT_TOOLKIT_VERSION}.`,
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "forge",
    label: "Forge Registry",
    href: PUBLIC_LINKS.forge,
    category: "trust",
    status: "unavailable listing",
    description: "Former supply-chain metadata and static-check profile.",
    sourceType: "automated",
    accuracy: "unverified",
    purpose: "independent-analysis",
    userValue: "Retain the former listing URL and its current availability state for transparency.",
    confirmedClaims: ["The listing URL currently returns 404."],
    limitations: [
      "Earlier supply-chain claims can no longer be confirmed from the unavailable page.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "vibehackers",
    label: "Vibehackers",
    href: PUBLIC_LINKS.vibehackers,
    category: "directory",
    status: "stale install guide",
    description: "Generated client configuration and prerequisite guide.",
    sourceType: "automated",
    accuracy: "stale",
    purpose: "installation-discovery",
    userValue: "Use its client-specific npx examples as a starting point, then compare them with primary metadata.",
    confirmedClaims: ["The page identifies the correct package, repository, stdio transport, and Node.js prerequisite."],
    limitations: [
      "It remains on version 0.14.0, lists only five tools, and incorrectly marks both environment variables as required.",
    ],
    featured: false,
    includeInSameAs: false,
  }),
  reviewedRegistryLink({
    id: "verifymcp",
    label: "VerifyMCP",
    href: PUBLIC_LINKS.verifyMcp,
    category: "audit",
    status: "new package metadata, earlier scan",
    description: "Dated third-party analysis of the published npm artifact and MCP schema.",
    sourceType: "automated",
    accuracy: "partial",
    purpose: "independent-analysis",
    userValue: "Inspect independent provenance and MCP schema checks for the recorded package version.",
    confirmedClaims: [
      "The JSON metadata lists version 0.21.0.",
      "The scan page reports that VerifyMCP analyzed version 0.20.0 on 2026-12-24 and verified its build provenance.",
    ],
    limitations: [
      "The report still lists 39 tools and marks the schema capture as incomplete. It does not confirm the runtime behavior of 0.21.0.",
      "VerifyMCP is beta and its findings are bounded automatic checks.",
      "The scan does not verify operational safety on a configured Docker/YDB deployment.",
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-12-24",
  }),
  reviewedRegistryLink({
    id: "clawhub",
    label: "ClawHub",
    href: PUBLIC_LINKS.clawHub,
    auditHref: PUBLIC_LINKS.clawHubAudit,
    category: "audit",
    status: "skill audit requires review",
    description: "Versioned automated security analysis of the published local-ydb skill.",
    sourceType: "automated",
    accuracy: "partial",
    purpose: "independent-analysis",
    userValue: "Discover the installable skill and inspect its credential-handling and administrative-risk findings.",
    confirmedClaims: [
      "ClawHub lists local-ydb skill version 1.0.2 under astandrik.",
      "The 2026-10-06 15:00 UTC audit records ClawScan as clean / benign, while the detailed page reports Outcome: Review.",
      "SkillSpector reports 28 findings: CRITICAL severity, DO_NOT_INSTALL recommendation.",
      "VirusTotal reports clean, with 0 malicious, 0 suspicious and 65 undetected results.",
      "The published runbook requires verified root-password rotation before shared or exposed use.",
    ],
    limitations: [
      "The card shows Pass while the detailed audit reports Review; read the detailed findings before installing.",
      "The static scan flags references/verification.md:43 as a Critical hardcoded-secret finding. The checked line reads the configured password file and does not embed a secret.",
      "The SkillSpector export includes 25 of 28 reported finding descriptions; the remaining 3 could not be individually checked.",
      "The audit covers the submitted skill artifact, not the npm MCP server or operational safety on a configured Docker/YDB deployment.",
      "Automated findings require source-level triage; a Pass label is not a security certification.",
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-10-06",
  }),
  reviewedRegistryLink({
    id: "agent-plugins-directory",
    label: "AgentPluginsDirectory.com",
    href: PUBLIC_LINKS.agentPluginsDirectory,
    category: "directory",
    status: "dated automated manifest validation",
    description: "Dated directory record for the repository Agent Plugin manifest.",
    sourceType: "automated",
    accuracy: "partial",
    purpose: "installation-discovery",
    userValue: "Discover the repository plugin and inspect its declared skill and MCP server.",
    confirmedClaims: [
      "AgentPluginsDirectory.com reports that it checked the manifest against Agent Plugins 1.0.0 on 2026-09-07.",
      "The checked manifest declares 1 skill and 1 MCP server.",
    ],
    limitations: [
      "Manifest validation is not runtime testing or proof of client marketplace availability.",
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-09-07",
  }),
  reviewedRegistryLink({
    id: "tashan",
    label: "Tashan",
    href: PUBLIC_LINKS.tashan,
    category: "audit",
    status: "dated automated package and documentation analysis",
    description: "Third-party package, provenance, and documentation observations.",
    sourceType: "automated",
    accuracy: "partial",
    purpose: "independent-analysis",
    userValue: "Inspect the package scan, documentation assessment, and published scoring methodology.",
    confirmedClaims: [
      "Tashan reports no known OSV advisories for version 0.18.2 in its 2026-09-12 scan and signed build provenance.",
      "Its documentation assessment covers tool descriptions, worked examples, setup, authentication, and stated limitations.",
    ],
    limitations: [
      "The OSV lookup covers this package, not its dependency tree; dependency-based access analysis does not see built-in APIs.",
      "Tashan does not test runtime behavior or operational safety on a configured Docker/YDB deployment; its score measures adoption and upkeep, not security.",
      "Release-history dates can differ from npm publication dates: Tashan lists 0.18.2 on 2026-09-13, while npm records publication on 2026-08-26.",
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-09-14",
  }),
  reviewedRegistryLink({
    id: "roninforge",
    label: "RoninForge / State of MCP",
    href: PUBLIC_LINKS.roninforge,
    category: "audit",
    status: "dated automated registry and package census",
    description: "Third-party registry, manifest, and package availability checks.",
    sourceType: "automated",
    accuracy: "partial",
    purpose: "independent-analysis",
    userValue: "Inspect dated registry and package checks with the individual probe results.",
    confirmedClaims: [
      "RoninForge reports an active registry entry, a schema-valid server.json, and published npm package version 0.18.2 in its 2026-09-13 census.",
    ],
    limitations: [
      "The repository probe reports an HTTP/2 error: response body closed. This probe error does not establish a defect in the package.",
      "RoninForge provides no runtime readiness verdict for this package-only server with no declared remote endpoint; metadata checks do not verify Docker/YDB operations.",
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-09-14",
  }),
  reviewedRegistryLink({
    id: "skillfoxx",
    label: "SkillFoxx",
    href: PUBLIC_LINKS.skillFoxx,
    category: "trust",
    status: "curated plugin profile with heuristic risk level",
    description: "Curated catalog card with install commands, fit guidance, and a heuristic risk rating.",
    sourceType: "community",
    accuracy: "partial",
    purpose: "installation-discovery",
    userValue: "Find Codex plugin and Gemini CLI install commands, fit guidance, and the comparison with the official ydb-mcp server.",
    confirmedClaims: [
      "SkillFoxx lists the plugin since 2026-09-23 with Codex plugin and Gemini CLI install commands that match the README.",
      "Its medium risk level cites Docker container control and DDL or restore mutations that run only after confirm: true.",
    ],
    limitations: [
      "The risk level is a heuristic category for tools that run code, make network calls, or read project files, not a code audit.",
      "The card shows no package version and notes that Claude Community and Gemini gallery publication were not complete at review time.",
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-09-28",
  }),
  reviewedRegistryLink({
    id: "mcpnav",
    label: "MCPNav",
    href: PUBLIC_LINKS.mcpNav,
    category: "directory",
    status: "registry-derived install profile",
    description: "Registry-derived directory card with the npm install command and a generic client configuration.",
    sourceType: "automated",
    accuracy: "stale",
    purpose: "installation-discovery",
    userValue: "Compare client setup examples with the published npm version.",
    confirmedClaims: [
      "MCPNav links the repository and provides npx -y @astandrik/local-ydb-mcp for installation.",
      "The listing uses public MCP Registry data and shows version 0.19.1.",
    ],
    limitations: [
      "The Pin version option selects 0.19.1, which lacks VDisk compaction.",
      "The example lists LOCAL_YDB_TOOLKIT_CONFIG separately. Set it or supply an absolute configPath.",
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-12-24",
  }),
  reviewedRegistryLink({
    id: "agentrank",
    label: "AgentRank",
    href: PUBLIC_LINKS.agentRank,
    category: "trust",
    status: "repository-metadata score",
    description: "Automated score built from GitHub stars, commit freshness, issue health, contributors, and dependents.",
    sourceType: "automated",
    accuracy: "partial",
    purpose: "independent-analysis",
    userValue: "Inspect the repository activity signals behind the score and the published scoring methodology.",
    confirmedClaims: [
      "AgentRank scored the canonical repository on 2026-09-28 from GitHub stars, commit freshness, issue health, contributors, and dependents, and it links the repository and methodology pages.",
      "The page reports no npm download data for the package.",
    ],
    limitations: [
      "The score measures repository metadata, not security, provenance, or runtime behavior, and the page files the project under Agent Framework rather than MCP server or skill.",
      "The score is recomputed daily and the page shows two different weight sets for it, so no numeric value is recorded here.",
    ],
    featured: false,
    includeInSameAs: false,
    lastChecked: "2026-09-28",
  }),
];

export const GUIDE_LINKS: GuideLink[] = [
  {
    id: "mcp-split",
    label: "local-ydb-mcp vs ydb-mcp",
    href: "/guides/local-ydb-mcp-vs-ydb-mcp",
    markdownHref: "/guides/local-ydb-mcp-vs-ydb-mcp.md",
    description:
      "Choose the local operations MCP server or the official database-level YDB MCP server.",
  },
  {
    id: "diagnostics",
    label: "Diagnose local-ydb with MCP tools",
    href: "/guides/diagnose-local-ydb-mcp",
    markdownHref: "/guides/diagnose-local-ydb-mcp.md",
    description:
      "Start with read-only status and healthcheck tools, then route by issue type.",
  },
  {
    id: "sql",
    label: "Run managed SQL against local YDB",
    href: "/guides/local-ydb-sql",
    markdownHref: "/guides/local-ydb-sql.md",
    description:
      "Use query, explain, and confirmed execute modes against the selected configured local-ydb profile.",
  },
  {
    id: "schema-ddl",
    label: "Generate YDB table schema DDL safely",
    href: "/guides/ydb-schema-ddl-mcp",
    markdownHref: "/guides/ydb-schema-ddl-mcp.md",
    description:
      "Generate, validate, plan, apply, inspect, and clean up YDB table DDL with confirm gates.",
  },
  {
    id: "ci",
    label: "Run local YDB in CI",
    href: "/guides/local-ydb-ci",
    markdownHref: "/guides/local-ydb-ci.md",
    description:
      "Use astandrik/setup-local-ydb for tenant, root-only, and auth-enabled GitHub Actions jobs.",
  },
  {
    id: "automation",
    label: "Local database deployment automation",
    href: "/guides/local-database-deployment-automation",
    markdownHref: "/guides/local-database-deployment-automation.md",
    description:
      "Operate local-ydb lifecycle workflows safely before schema or test work starts.",
  },
  {
    id: "tool-roundup",
    label: "Best tools for local YDB AI-agent workflows",
    href: "/guides/best-tools-local-ydb-ai-agents",
    markdownHref: "/guides/best-tools-local-ydb-ai-agents.md",
    description:
      "Compare local-ydb-mcp, ydb-mcp, setup-local-ydb, YDB CLI, and the local-ydb Docker image.",
  },
];

export const LOCAL_YDB_PRODUCT = {
  name: "local-ydb-toolkit",
  title: "local-ydb-toolkit - agent operations for local YDB",
  summary:
    "Docker-based local-ydb operations for AI agents, with plan-first lifecycle tools, managed SQL, a repository Agent Plugin, a reusable Codex skill, and a GitHub Action for disposable YDB in CI.",
  description:
    "local-ydb-toolkit helps agents inspect, query, bootstrap, diagnose, harden, migrate, and upgrade configured local-ydb deployments without turning operational changes into blind shell scripts.",
  primaryCta: {
    label: "Use the MCP server",
    command: "npx @astandrik/local-ydb-mcp@latest",
    href: PUBLIC_LINKS.npm,
  },
  badges: [
    "Plan-first mutations",
    "Read-only diagnostics",
    "TOON-aware responses",
    "Node.js stdio MCP",
    "GitHub Actions CI",
  ],
} as const;

export const TOOLKIT_RELEASE = {
  package: "@astandrik/local-ydb-mcp",
  version: CURRENT_TOOLKIT_VERSION,
  toolCount: 40,
  checkedAt: "2026-12-24",
} as const;

export const AGENT_BOUNDARIES = {
  remotePromoMcp:
    "The remote promo MCP is read-only. It explains the product, install paths, workflows, routing guidance, and public links.",
  localOperations:
    "Actual local-ydb operations stay in the local stdio MCP server. Mutating tools return a plan first and execute only when confirm: true is supplied by an approved user workflow.",
  credentials:
    "Private local-ydb config files, SSH settings, password files, and database credentials stay on the user's machine or CI runner.",
} as const;

export const INSTALL_OPTIONS: InstallOption[] = [
  {
    id: "mcp-npx",
    label: "MCP server via npx",
    audience: "Agents and MCP clients that need to operate local-ydb targets.",
    command: "npx @astandrik/local-ydb-mcp@latest",
    configSnippet: `{
  "mcpServers": {
    "local-ydb": {
      "command": "npx",
      "args": ["-y", "--prefer-online", "@astandrik/local-ydb-mcp@latest"],
      "env": {
        "LOCAL_YDB_TOOLKIT_CONFIG": "/path/to/local-ydb.config.json",
        "LOCAL_YDB_MCP_CONTENT_FORMAT": "toon"
      }
    }
  }
}`,
    description:
      "Run the local stdio MCP server where Docker, SSH profiles, and local-ydb credentials are available.",
  },
  {
    id: "codex-skill",
    label: "Codex skill",
    audience:
      "Codex users who want reusable local-ydb operational guidance even before calling tools.",
    command:
      "$skill-installer install https://github.com/astandrik/local-ydb-toolkit/tree/main/skills/local-ydb",
    configSnippet:
      "Restart Codex after installation if the local-ydb skill does not appear immediately.",
    description:
      "Install the local-ydb skill so Codex has task-specific runbooks, topology guidance, and safety constraints.",
  },
  {
    id: "github-action",
    label: "GitHub Action",
    audience: "CI jobs that need an ephemeral tenant or root-only local YDB.",
    command: "uses: astandrik/setup-local-ydb@v1",
    configSnippet: `- uses: astandrik/setup-local-ydb@v1
  id: ydb
  with:
    version: 26.1.1.6
    topology: tenant
    tenant: /local/test`,
    description:
      "Bootstrap tenant, root-only, or auth-enabled local-ydb in GitHub Actions and export connection metadata for later steps.",
  },
  {
    id: "codex-plugin",
    label: "Codex Agent Plugin (repo marketplace)",
    audience:
      "Codex users who want the local-ydb skill and pinned local stdio MCP server installed together.",
    command: `codex plugin marketplace add astandrik/local-ydb-toolkit --ref main
codex plugin add local-ydb-toolkit@local-ydb-toolkit`,
    configSnippet:
      "To update an existing installation, run codex plugin marketplace upgrade local-ydb-toolkit. Start a new Codex session after installation. This repository marketplace plugin is separate from the public OpenAI skills-only submission, which has not been published.",
    description:
      `Plugin 0.1.11 bundles the local-ydb skill with MCP ${CURRENT_TOOLKIT_VERSION}. Requires Node.js 20.19+ and npm. Use an absolute configPath or LOCAL_YDB_TOOLKIT_CONFIG because MCP starts from the plugin root.`,
  },
];

export function getInstallOption(id: InstallOptionId): InstallOption {
  const option = INSTALL_OPTIONS.find((candidate) => candidate.id === id);

  if (!option) {
    throw new Error(`Missing install option: ${id}`);
  }

  return option;
}

export const WORKFLOWS: Workflow[] = [
  {
    id: "diagnostics",
    title: "Diagnostics",
    description:
      "Inventory Docker state, inspect database and tenant health, read logs, and route focused node, scheme, or GraphShard checks.",
    tools: [
      "local_ydb_inventory",
      "local_ydb_database_status",
      "local_ydb_healthcheck",
      "local_ydb_container_logs",
      "local_ydb_status_report",
      "local_ydb_tenant_check",
      "local_ydb_scheme",
      "local_ydb_nodes_check",
      "local_ydb_graphshard_check",
    ],
  },
  {
    id: "query",
    title: "Managed SQL",
    description:
      "Run bounded YQL against the selected configured local-ydb profile: SnapshotRO query, non-executing explain, or plan-first confirmed execution.",
    tools: ["local_ydb_sql"],
  },
  {
    id: "schema",
    title: "Schema",
    description:
      "Generate strict YDB table DDL, validate it through the official SDK, and apply only after explicit confirmation.",
    tools: ["local_ydb_generate_schema", "local_ydb_apply_schema"],
  },
  {
    id: "auth",
    title: "Auth hardening",
    description:
      "Inspect permissions, verify auth posture, run a compatibility preflight, apply native auth by recreating configured dynamic nodes, and rotate the root password through reviewed plans.",
    tools: [
      "local_ydb_permissions",
      "local_ydb_auth_check",
      "local_ydb_prepare_auth_config",
      "local_ydb_write_dynamic_auth_config",
      "local_ydb_apply_auth_hardening",
      "local_ydb_set_root_password",
    ],
  },
  {
    id: "bootstrap",
    title: "Bootstrap and lifecycle",
    description:
      "Check prerequisites, create root or tenant topologies, bootstrap every configured node from dynamicNodeCount, and use restart or bootstrap to restore declarative topology before reviewed teardown.",
    tools: [
      "local_ydb_check_prerequisites",
      "local_ydb_bootstrap_root_database",
      "local_ydb_bootstrap",
      "local_ydb_destroy_stack",
      "local_ydb_restart_stack",
      "local_ydb_create_tenant",
      "local_ydb_start_dynamic_node",
    ],
  },
  {
    id: "dynamic-nodes",
    title: "Dynamic nodes",
    description:
      "Add or remove one-off nodes above the configured dynamicNodeCount; explicitly removing a configured suffix creates drift that restart or bootstrap restores.",
    tools: [
      "local_ydb_add_dynamic_nodes",
      "local_ydb_remove_dynamic_nodes",
    ],
  },
  {
    id: "storage",
    title: "Storage",
    description:
      "Inspect placement, add groups and verify cleanup targets. Compact LogoBlobs on one VDisk with the reviewed planId and confirm: true. Over SSH, port 8765 can stay unpublished on a single Docker network with a static private IPv4 address. Group reduction preserves exact one-off node ports and stops on incomplete node definitions.",
    tools: [
      "local_ydb_storage_placement",
      "local_ydb_compact_vdisk",
      "local_ydb_storage_leftovers",
      "local_ydb_add_storage_groups",
      "local_ydb_reduce_storage_groups",
      "local_ydb_cleanup_storage",
    ],
  },
  {
    id: "backup",
    title: "Backup/restore",
    description:
      "List available dumps, dump tenant-relative paths, and restore with optional scheme and bounded count-query verification.",
    tools: [
      "local_ydb_list_dumps",
      "local_ydb_dump_tenant",
      "local_ydb_restore_tenant",
    ],
  },
  {
    id: "upgrade",
    title: "Version upgrades",
    description:
      "Discover image tags, track local_ydb_pull_status.progressPercent as monotonic layer-based progress (0-99 while running, 100 after success, last value after error; not byte progress), and upgrade while preserving exact one-off ports and stopping on incomplete node definitions.",
    tools: [
      "local_ydb_list_versions",
      "local_ydb_pull_image",
      "local_ydb_pull_status",
      "local_ydb_upgrade_version",
    ],
  },
];

export function getAgentRoutingGuidance(): string {
  return [
    "Use local-ydb-toolkit when the user needs to operate Docker-based local-ydb environments: prerequisite checks, bootstrap, diagnostics, managed SQL, schema DDL generation/validation/application, auth hardening, storage workflows, dump listing, path-level dump/restore, or version upgrades.",
    "Use local_ydb_sql for bounded managed YQL against the selected configured local-ydb profile: query is SnapshotRO, explain returns plan/AST without execution, and execute stays plan-first until confirm: true.",
    "Use ydb/ydb-mcp when the user has an arbitrary reachable YDB endpoint and needs general database-level SQL, directory listing, path inspection, or query-oriented exploration outside the configured local-ydb lifecycle context.",
    "Use the remote promo MCP only for product discovery, install snippets, workflow summaries, and routing guidance. It does not execute local-ydb operations.",
    "For actual local operations, connect the local stdio MCP server with @astandrik/local-ydb-mcp@latest and keep private config paths and credentials local.",
  ].join("\n\n");
}
