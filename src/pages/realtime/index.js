import Layout from "@theme/Layout"
import HomepageBanner from "@site/src/components/HomepageBanner"
import Hero from "../../components/landing/Hero"
import Sections from "../../components/landing/Sections"
import Capabilities from "../../components/landing/Capabilities"
import FeaturesNew from "../../components/landing/FeaturesNew"
import UseCases from "../../components/landing/UseCases"
import ReleaseCadence from "../../components/landing/ReleaseCadence"
import PricingTable from "../../components/landing/Pricing"

export default function RealtimeProductPage() {
  return (
    <>
      <HomepageBanner />
      <Layout
        title="Hotsock Realtime · Private, self-hosted WebSocket messaging for AWS"
        description="Hotsock Realtime is a real-time WebSockets service for your web and mobile applications, fully managed and self-hosted in your AWS account."
      >
        <Hero />
        <Sections />
        <Capabilities />
        <FeaturesNew />
        <UseCases />
        <ReleaseCadence />
        <PricingTable />
      </Layout>
    </>
  )
}
