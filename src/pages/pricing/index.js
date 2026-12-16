import React from "react"
import Layout from "@theme/Layout"
import Link from "@docusaurus/Link"
import Wrapper from "@site/src/components/global/Wrapper"
import PricingTable from "@site/src/components/landing/Pricing"

export default function PricingPage() {
  return (
    <Layout
      title="Pricing"
      description="Simple, predictable flat-rate licensing for Hotsock products. Start free forever, upgrade per AWS account for unlimited usage."
    >
      <div className="hero-bg relative w-full py-12 lg:py-16 border-solid border-b border-t-0 border-x-0 border-gray-200 dark:border-slate-800">
        <Wrapper>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-3">
              Hotsock Licensing &amp; Pricing
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Simple, flat-rate pricing per AWS account
            </h1>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed m-0">
              Every Hotsock product runs privately in your AWS account with a
              generous Free Tier and straightforward licensing — no per-seat or
              per-connection surprises.
            </p>
          </div>
        </Wrapper>
      </div>

      <div className="w-full py-12 lg:py-16" id="realtime">
        <Wrapper>
          <div className="text-center mb-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
              Hotsock Realtime
            </span>
          </div>
        </Wrapper>
        <PricingTable />
        <Wrapper>
          <div className="text-center mt-4 text-sm text-gray-600 dark:text-gray-400">
            Have questions about Free Tier limits, multiple AWS accounts, or
            distributing Hotsock Realtime to your customers?{" "}
            <Link to="/docs/realtime/licensing/pricing/#faqs">
              Read the Hotsock Realtime Pricing FAQs →
            </Link>
          </div>
        </Wrapper>
      </div>
    </Layout>
  )
}
