const PRODUCTS = [
  {
    id: "realtime",
    name: "Hotsock Realtime",
    shortName: "Realtime",
    category: "WebSockets & Pub/Sub",
    tagline: "Private, serverless WebSocket messaging in your AWS account",
    description:
      "Production-ready WebSockets with private and presence channels, persistent channel storage, message history, reactions, and SNS/EventBridge pub/sub — deployed in your AWS account in minutes.",
    href: "/realtime/",
    docsHref: "/docs/realtime/",
    installHref: "/docs/realtime/installation/initial-setup/",
    examplesHref: "/examples/realtime/",
    pricingHref: "/docs/realtime/licensing/pricing/",
    changelogHref: "/docs/realtime/installation/changelog/",
    repoHref: "https://github.com/hotsock/realtime",
    latestVersion: "v1.15",
    pricingSummary:
      "Free up to 1M messages/mo · $99/mo or $999/yr per AWS account",
    highlights: [
      "Private & presence channels",
      "Channel storage & message history",
      "SNS & EventBridge pub/sub",
      "1M messages/month free forever",
    ],
    quickLinks: [
      {
        label: "Introduction",
        href: "/docs/realtime/",
      },
      {
        label: "Initial Setup",
        href: "/docs/realtime/installation/initial-setup/",
      },
      {
        label: "Authentication & Claims",
        href: "/docs/realtime/connections/claims/",
      },
      {
        label: "Publish Messages",
        href: "/docs/realtime/server-api/publish-messages/",
      },
      {
        label: "Pricing",
        href: "/docs/realtime/licensing/pricing/",
      },
      {
        label: "Changelog",
        href: "/docs/realtime/installation/changelog/",
      },
    ],
  },
]

function getProductById(id) {
  return PRODUCTS.find((product) => product.id === id) || null
}

function getProductContextByPath(pathname) {
  if (!pathname) {
    return null
  }
  for (const product of PRODUCTS) {
    if (pathname.startsWith(product.docsHref)) {
      return { product, section: "Documentation", hubHref: "/docs/" }
    }
    if (product.examplesHref && pathname.startsWith(product.examplesHref)) {
      return { product, section: "Examples", hubHref: "/examples/" }
    }
  }
  return null
}

module.exports = {
  PRODUCTS,
  getProductById,
  getProductContextByPath,
}
