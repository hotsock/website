import React from "react"
import Link from "@docusaurus/Link"
import Wrapper from "../global/Wrapper"
import Arrow from "../../icons/arrow"
import { buttonVariants } from "../../lib/utils"
import { PRODUCTS } from "../../data/products"

function ProductsSection() {
  const isSingleProduct = PRODUCTS.length === 1

  return (
    <div className="w-full py-16 lg:py-24 bg-[#FDF6FA] dark:bg-slate-800/40 border-solid border-t border-b border-x-0 border-gray-100 dark:border-slate-800">
      <Wrapper>
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-3">
            Products
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Built to run inside your AWS account
          </h2>
          <p className="text-lg lg:text-xl text-gray-700 dark:text-gray-300 leading-relaxed m-0">
            Every Hotsock product deploys via CloudFormation with
            least-privilege IAM guardrails, automatic updates, and zero servers
            to manage.
          </p>
        </div>

        <div
          className={
            isSingleProduct
              ? "max-w-5xl mx-auto"
              : "grid grid-cols-1 lg:grid-cols-2 gap-8"
          }
        >
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className={`rounded-2xl border border-solid border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900/70 shadow-sm overflow-hidden ${
                isSingleProduct
                  ? "grid grid-cols-1 lg:grid-cols-12"
                  : "flex flex-col"
              }`}
            >
              <div
                className={`p-8 flex flex-col ${
                  isSingleProduct ? "lg:col-span-7" : ""
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                    {product.category}
                  </span>
                  {product.latestVersion && (
                    <span className="text-xs font-mono font-semibold text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
                      {product.latestVersion}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                  <Link
                    to={product.href}
                    className="text-gray-900 dark:text-white no-underline hover:text-primary hover:no-underline"
                  >
                    {product.name}
                  </Link>
                </h3>

                <p className="text-base lg:text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  {product.description}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 list-none p-0 m-0 mb-8">
                  {product.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                    >
                      <span className="text-primary font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-3">
                  <Link
                    to={product.href}
                    className={`inline-flex items-center group ${buttonVariants(
                      {
                        size: "default",
                      },
                    )}`}
                  >
                    <span className="mr-2 group-hover:mr-3 transition-all">
                      Explore {product.shortName}
                    </span>
                    <Arrow className="fill-current w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to={product.docsHref}
                    className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-800 dark:text-gray-200 rounded-md border border-solid border-gray-300 dark:border-slate-600 no-underline hover:border-primary hover:text-primary hover:no-underline transition-colors"
                  >
                    Read Docs
                  </Link>
                  {product.examplesHref && (
                    <Link
                      to={product.examplesHref}
                      className="inline-flex items-center px-3 py-2 text-sm font-medium text-primary no-underline hover:underline"
                    >
                      Live demos →
                    </Link>
                  )}
                </div>
              </div>

              <div
                className={`p-8 bg-gradient-to-br from-pink-50/70 to-purple-50/50 dark:from-slate-800/80 dark:to-slate-900/80 border-solid border-gray-200 dark:border-slate-700 flex flex-col justify-between ${
                  isSingleProduct
                    ? "lg:col-span-5 border-t lg:border-t-0 lg:border-l border-r-0 border-b-0"
                    : "border-t border-l-0 border-r-0 border-b-0"
                }`}
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                    Quick links
                  </p>
                  <div className="space-y-2 mb-6">
                    {product.quickLinks.map((link) => (
                      <Link
                        key={link.href}
                        to={link.href}
                        className="flex items-center justify-between rounded-lg bg-white/80 dark:bg-slate-900/60 border border-solid border-gray-200/80 dark:border-slate-700 px-3.5 py-2 text-sm font-medium text-gray-800 dark:text-gray-200 no-underline hover:border-primary/60 hover:text-primary hover:no-underline transition-colors"
                      >
                        <span>{link.label}</span>
                        <Arrow className="fill-current w-3.5 h-3.5 opacity-70" />
                      </Link>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 m-0 pt-4 border-solid border-t border-b-0 border-x-0 border-gray-200/80 dark:border-slate-700">
                  {product.pricingSummary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Wrapper>
    </div>
  )
}

export default ProductsSection
