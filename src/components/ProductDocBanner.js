import React from "react"
import Link from "@docusaurus/Link"
import { useDoc } from "@docusaurus/plugin-content-docs/client"
import { getProductContextByPath } from "@site/src/data/products"

export default function ProductDocBanner() {
  const { metadata } = useDoc()
  const context = getProductContextByPath(metadata?.permalink)

  if (!context) {
    return null
  }

  const { product, section, hubHref } = context

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-solid border-primary/20 bg-primary/5 px-3.5 py-2 text-xs">
      <div className="flex flex-wrap items-center gap-2">
        <Link
          to={product.href}
          className="inline-flex items-center gap-1.5 font-semibold text-primary no-underline hover:underline"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
          {product.name}
        </Link>
        <span className="text-gray-400 dark:text-gray-500">/</span>
        <span className="font-medium text-gray-700 dark:text-gray-300">
          {section}
        </span>
        {product.latestVersion && section === "Documentation" && (
          <Link
            to={product.changelogHref}
            className="rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-primary no-underline hover:bg-primary/20 hover:no-underline"
          >
            {product.latestVersion}
          </Link>
        )}
      </div>
      <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
        <Link
          to={product.href}
          className="text-gray-600 no-underline hover:text-primary hover:no-underline dark:text-gray-400 dark:hover:text-primary"
        >
          Product overview
        </Link>
        <span className="text-gray-300 dark:text-gray-600">·</span>
        <Link
          to={hubHref}
          className="text-gray-600 no-underline hover:text-primary hover:no-underline dark:text-gray-400 dark:hover:text-primary"
        >
          All {section.toLowerCase()}
        </Link>
      </div>
    </div>
  )
}
