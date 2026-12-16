// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  realtimeExamples: [
    {
      type: "html",
      value: `
        <a href="/realtime/" class="product-sidebar-header">
          <span class="product-sidebar-kicker">Product Examples</span>
          <span class="product-sidebar-title">Hotsock Realtime</span>
        </a>
      `,
      defaultStyle: false,
    },
    {
      type: "doc",
      label: "Overview",
      id: "overview",
    },
    {
      type: "category",
      label: "Examples",
      collapsible: false,
      items: [
        "real-time-chat",
        "live-dashboard",
        "collaborative-todo",
        "notification-feed",
      ],
    },
  ],
}

module.exports = sidebars
