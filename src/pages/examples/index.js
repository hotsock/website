import React from "react"
import Layout from "@theme/Layout"
import Link from "@docusaurus/Link"
import Wrapper from "@site/src/components/global/Wrapper"
import Arrow from "@site/src/icons/arrow"

const PRODUCT_EXAMPLES = [
  {
    productId: "realtime",
    productName: "Hotsock Realtime",
    productHref: "/realtime/",
    overviewHref: "/examples/realtime/",
    description:
      "Interactive live demos powered by Hotsock Realtime WebSockets, presence channels, message storage, reactions, and channel aliases.",
    examples: [
      {
        label: "Chat",
        title: "Real-Time Chat",
        description:
          "Two users exchange messages and reactions in real time with typing indicators and persistent chat history.",
        href: "/examples/realtime/real-time-chat/",
      },
      {
        label: "Dashboards",
        title: "Live Dashboard",
        description:
          "A metrics dashboard receiving real-time server-published updates, charts, and alerts.",
        href: "/examples/realtime/live-dashboard/",
      },
      {
        label: "Collaboration",
        title: "Collaborative To-Do List",
        description:
          "Two users manage a shared to-do list backed by stored messages and Client HTTP API history.",
        href: "/examples/realtime/collaborative-todo/",
      },
      {
        label: "Notifications",
        title: "Notification Feed",
        description:
          "A notification bell with real-time delivery using channel aliases and auto-subscribe.",
        href: "/examples/realtime/notification-feed/",
      },
    ],
  },
]

export default function ExamplesHub() {
  return (
    <Layout
      title="Examples"
      description="Live interactive examples and source code walkthroughs for Hotsock products."
    >
      <div className="hero-bg relative w-full py-12 lg:py-16 border-solid border-b border-t-0 border-x-0 border-gray-200 dark:border-slate-800">
        <Wrapper>
          <div className="max-w-3xl">
            <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-3">
              Interactive Examples
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Try Hotsock products live
            </h1>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed m-0">
              Each example includes a live interactive demo and a complete
              walkthrough you can run and adapt in your own application.
            </p>
          </div>
        </Wrapper>
      </div>

      <div className="w-full py-12 lg:py-16">
        <Wrapper>
          <div className="space-y-16">
            {PRODUCT_EXAMPLES.map((group) => (
              <section key={group.productId}>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                  <div className="max-w-2xl">
                    <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-1 rounded-full mb-3">
                      {group.productName}
                    </span>
                    <h2 className="text-2xl lg:text-3xl font-bold mb-2">
                      {group.productName} Examples
                    </h2>
                    <p className="text-base text-gray-600 dark:text-gray-400 m-0">
                      {group.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Link
                      to={group.overviewHref}
                      className="inline-flex items-center gap-2 font-semibold text-primary no-underline hover:underline"
                    >
                      <span>Examples overview</span>
                      <Arrow className="fill-current w-4 h-4" />
                    </Link>
                    <Link
                      to={group.productHref}
                      className="text-sm font-medium text-gray-600 dark:text-gray-400 no-underline hover:text-primary"
                    >
                      Product page
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {group.examples.map((example) => (
                    <Link
                      key={example.href}
                      to={example.href}
                      className="group flex flex-col rounded-2xl border border-solid border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-6 no-underline hover:no-underline hover:border-primary/60 hover:shadow-md transition-all"
                    >
                      <span className="self-start text-[11px] font-semibold uppercase tracking-widest text-primary bg-primary/10 px-2.5 py-1 rounded-full mb-3">
                        {example.label}
                      </span>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
                        {example.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 flex-grow">
                        {example.description}
                      </p>
                      <div className="flex items-center gap-2 text-primary font-medium text-sm">
                        <span>Open live demo</span>
                        <Arrow className="fill-current w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Wrapper>
      </div>
    </Layout>
  )
}
