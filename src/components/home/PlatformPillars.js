import React from "react"
import Link from "@docusaurus/Link"
import Wrapper from "../global/Wrapper"
import Arrow from "../../icons/arrow"

const PILLARS = [
  {
    title: "Your AWS account, your data",
    description:
      "Every byte stays inside your own AWS account. No third-party multi-tenant clusters, no data leaving your compliance boundary, and full visibility into every resource.",
    icon: "◈",
  },
  {
    title: "Pure serverless architecture",
    description:
      "Built exclusively on managed AWS serverless services. Installations scale to zero when idle and handle production spikes without clusters, containers, or capacity planning.",
    icon: "⚡",
  },
  {
    title: "Installed & updated via CloudFormation",
    description:
      "Deploy in minutes with least-privilege IAM permissions boundaries. Automatic, backwards-compatible updates keep your stacks current with zero downtime.",
    icon: "↻",
  },
  {
    title: "Predictable flat-rate licensing",
    description:
      "Start with a generous Free Tier forever and upgrade per AWS account when you're ready. You pay AWS directly for infrastructure with no middleman markup.",
    icon: "✓",
  },
]

function PlatformPillars() {
  return (
    <div className="w-full py-16 lg:py-24">
      <Wrapper>
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-3">
            The Hotsock approach
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Cloud-native infrastructure without the vendor lock-in
          </h2>
          <p className="text-lg lg:text-xl text-gray-700 dark:text-gray-300 leading-relaxed m-0">
            Get the convenience of a managed SaaS with the privacy, cost
            transparency, and control of self-hosting in AWS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-solid border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900/40 p-7"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xl font-bold mb-4">
                {pillar.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {pillar.title}
              </h3>
              <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed m-0">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 border border-solid border-primary/20 p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-2">
              Latest announcement
            </p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Introducing Hotsock Realtime v1.15
            </h3>
            <p className="text-base text-gray-700 dark:text-gray-300 m-0">
              Read about our new product name, simplified parameterless
              licensing, and how we're setting up Hotsock for the future.
            </p>
          </div>
          <Link
            to="/blog/introducing-hotsock-realtime-v1.15"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white no-underline hover:bg-primary/90 hover:text-white hover:no-underline flex-shrink-0"
          >
            <span>Read the blog post</span>
            <Arrow className="fill-current w-4 h-4" />
          </Link>
        </div>
      </Wrapper>
    </div>
  )
}

export default PlatformPillars
