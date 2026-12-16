import Layout from "@theme/Layout"
import HomepageBanner from "@site/src/components/HomepageBanner"
import PlatformHero from "../components/home/PlatformHero"
import ProductsSection from "../components/home/ProductsSection"
import PlatformPillars from "../components/home/PlatformPillars"

export default function Home() {
  return (
    <>
      <HomepageBanner />
      <Layout
        title="Private, self-hosted serverless infrastructure for AWS"
        description="Hotsock builds fully managed, self-hosted serverless services that run privately in your AWS account — starting with Hotsock Realtime."
      >
        <PlatformHero />
        <ProductsSection />
        <PlatformPillars />
      </Layout>
    </>
  )
}
