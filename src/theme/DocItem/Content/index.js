import React from "react"
import DocItemContent from "@theme-original/DocItem/Content"
import ProductDocBanner from "@site/src/components/ProductDocBanner"

export default function DocItemContentWrapper(props) {
  return (
    <>
      <ProductDocBanner />
      <DocItemContent {...props} />
    </>
  )
}
