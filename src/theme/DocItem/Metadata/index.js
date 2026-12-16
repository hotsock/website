import React from "react"
import { PageMetadata } from "@docusaurus/theme-common"
import { useDoc } from "@docusaurus/plugin-content-docs/client"
import { getProductContextByPath } from "@site/src/data/products"

export default function DocItemMetadata() {
  const { metadata, frontMatter, assets } = useDoc()
  const context = getProductContextByPath(metadata?.permalink)

  let title = metadata.title
  if (context && title) {
    const productName = context.product.name
    if (!title.toLowerCase().includes(productName.toLowerCase())) {
      title = `${title} · ${productName} ${context.section}`
    }
  }

  return (
    <PageMetadata
      title={title}
      description={metadata.description}
      keywords={frontMatter.keywords}
      image={assets.image ?? frontMatter.image}
    />
  )
}
