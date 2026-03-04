import Link from "next/link";

const siteName = "Bigjoe";

export default function CataloguePage() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-[#171717] max-w-[600px] w-full mx-auto">
      <header className="border-b border-[#e5e5e5] py-6 px-6 md:px-12 mt-[20px]">
        <nav className="max-w-2xl mx-auto flex items-center justify-center">
          <div className="inline-flex items-center rounded-full border border-[#e5e5e5] bg-white p-1">
            <Link
              href="/"
              className="rounded-full px-4 py-2 text-sm font-medium text-[#737373] hover:text-[#171717] hover:bg-[#f5f5f5] transition-colors"
            >
              Index
            </Link>
            <Link
              href="/blog"
              className="rounded-full px-4 py-2 text-sm font-medium text-[#737373] hover:text-[#171717] hover:bg-[#f5f5f5] transition-colors"
            >
              Blog
            </Link>
            <span className="rounded-full px-4 py-2 text-sm font-medium text-[#171717] bg-[#f5f5f5]">
              Catalogue
            </span>
          </div>
        </nav>
      </header>

      <main className="max-w-2xl mx-auto py-16 px-6 md:px-12">
        <h1 className="text-3xl font-semibold tracking-tight mb-8">
          Best work
        </h1>
        <p className="text-[15px] leading-[1.75] text-[#737373] mb-10">
          A small selection of projects and DevRel work I’m most proud of.
        </p>

        <div className="space-y-10">
          <article>
            <h2 className="text-[15px] font-semibold text-[#171717]">
              GasGuard – Gasless Web3 Onboarding
            </h2>
            <p className="mt-1 text-[13px] text-[#737373]">
              Product engineer · Next.js, TypeScript, Solidity
            </p>
            <p className="mt-3 text-[14px] leading-[1.7] text-[#737373]">
              Built a seamless onboarding experience that lets users interact with
              dApps without holding crypto upfront, using meta-transactions and
              smart contract abstractions.
            </p>
            <a
              href="#"
              className="mt-2 inline-flex text-[13px] font-medium text-[#171717] underline underline-offset-4"
            >
              View case study
            </a>
          </article>

          <article>
            <h2 className="text-[15px] font-semibold text-[#171717]">
              StellarLend – DeFi Lending Dashboard
            </h2>
            <p className="mt-1 text-[13px] text-[#737373]">
              Frontend lead · React, Tailwind, charts
            </p>
            <p className="mt-3 text-[14px] leading-[1.7] text-[#737373]">
              Designed and implemented a clean analytics dashboard for tracking
              lending pools, collateral health, and on-chain activity in real time.
            </p>
            <a
              href="#"
              className="mt-2 inline-flex text-[13px] font-medium text-[#171717] underline underline-offset-4"
            >
              View live project
            </a>
          </article>

          <article>
            <h2 className="text-[15px] font-semibold text-[#171717]">
              DevRel Content Library
            </h2>
            <p className="mt-1 text-[13px] text-[#737373]">
              Developer Relations · Docs, tutorials, sample apps
            </p>
            <p className="mt-3 text-[14px] leading-[1.7] text-[#737373]">
              Curated a set of guides, example repositories, and code snippets to
              help developers ship faster with our SDKs, improving activation and
              retention across the funnel.
            </p>
            <a
              href="#"
              className="mt-2 inline-flex text-[13px] font-medium text-[#171717] underline underline-offset-4"
            >
              Browse resources
            </a>
          </article>
        </div>
      </main>
    </div>
  );
}

