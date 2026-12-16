import React from "react"
import Layout from "@theme/Layout"
import Link from "@docusaurus/Link"
import Wrapper from "@site/src/components/global/Wrapper"
import Arrow from "@site/src/icons/arrow"
import { PRODUCTS } from "@site/src/data/products"

export default function DocsHub() {
  return (
    <Layout
      title="Documentation"
      description="Documentation for Hotsock products — private, serverless AWS infrastructure deployed in your own AWS account."
    >
      <div className="hero-bg relative w-full py-12 lg:py-16 border-solid border-b border-t-0 border-x-0 border-gray-200 dark:border-slate-800">
        <Wrapper>
          <div className="max-w-3xl">
            <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-3">
              Hotsock Documentation
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Choose a product to explore
            </h1>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed m-0">
              Guides, installation steps, API references, and licensing details
              for Hotsock's self-hosted AWS services.
            </p>
          </div>
        </Wrapper>
      </div>

      <div className="w-full py-12 lg:py-16">
        <Wrapper>
          <div
            className={`grid grid-cols-1 gap-8 ${
              PRODUCTS.length > 1 ? "lg:grid-cols-2" : "max-w-4xl"
            }`}
          >
            {PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="flex flex-col rounded-2xl border border-solid border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-7 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                    {product.category}
                  </span>
                  {product.latestVersion && (
                    <Link
                      to={product.changelogHref}
                      className="text-xs font-mono font-semibold text-gray-600 dark:text-gray-400 no-underline hover:text-primary"
                    >
                      Latest: {product.latestVersion}
                    </Link>
                  )}
                </div>

                <h2 className="text-2xl lg:text-3xl font-bold mb-2">
                  <Link
                    to={product.docsHref}
                    className="text-gray-900 dark:text-white no-underline hover:text-primary hover:no-underline"
                  >
                    {product.name}
                  </Link>
                </h2>

                <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                  {product.description}
                </p>

                <div className="mb-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                    Popular documentation pages
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {product.quickLinks.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="flex items-center justify-between rounded-lg border border-solid border-gray-200 dark:border-slate-700 px-3.5 py-2.5 text-sm font-medium text-gray-800 dark:text-gray-200 no-underline hover:border-primary/60 hover:text-primary hover:no-underline transition-colors"
                      >
                        <span>{item.label}</span>
                        <Arrow className="fill-current w-3.5 h-3.5 opacity-70" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-4 pt-4 border-solid border-t border-b-0 border-x-0 border-gray-100 dark:border-slate-800">
                  <Link
                    to={product.docsHref}
                    className="inline-flex items-center gap-2 font-semibold text-primary no-underline hover:underline"
                  >
                    <span>Browse {product.name} Docs</span>
                    <Arrow className="fill-current w-4 h-4" />
                  </Link>
                  <Link
                    to={product.href}
                    className="text-sm font-medium text-gray-600 dark:text-gray-400 no-underline hover:text-primary"
                  >
                    Product overview
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Wrapper>
      </div>
    </Layout>
  )
}
