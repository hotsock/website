// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  realtimeDocs: [
    {
      type: "html",
      value: `
        <a href="/realtime/" class="product-sidebar-header">
          <span class="product-sidebar-kicker">Product Docs</span>
          <span class="product-sidebar-title">Hotsock Realtime</span>
        </a>
      `,
      defaultStyle: false,
    },
    "introduction",
    {
      type: "category",
      label: "Installation",
      items: [
        "installation/initial-setup",
        "installation/region-support",
        "installation/updates",
        "installation/custom-domains",
        "installation/http-api-settings",
        "installation/security",
        "installation/changelog",
        "installation/versioning",
        "installation/uninstallation",
      ],
      collapsible: false,
    },
    {
      type: "category",
      label: "Connections",
      items: [
        "connections/authentication",
        "connections/claims",
        "connections/client-http-api",
        "connections/connect-and-subscribe",
        "connections/keep-alive",
      ],
      collapsible: false,
    },
    {
      type: "category",
      label: "Channels",
      items: [
        "channels/overview",
        "channels/standard",
        "channels/presence",
        "channels/storage",
        "channels/client-messages",
      ],
      collapsible: false,
    },
    {
      type: "category",
      label: "Server API",
      items: [
        "server-api/channels",
        "server-api/logging",
        "server-api/publish-messages",
        "server-api/events",
        "server-api/web-console",
      ],
      collapsible: false,
    },
    {
      type: "category",
      label: "Licensing",
      items: [
        "licensing/paid-tier-upgrade",
        "licensing/pricing",
        "licensing/support",
      ],
      collapsible: false,
    },
    {
      type: "category",
      label: "Performance",
      items: ["performance/limits-and-scaling"],
      collapsible: false,
    },
  ],
}

module.exports = sidebars
