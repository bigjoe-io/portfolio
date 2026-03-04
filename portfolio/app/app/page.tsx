import Link from "next/link";

const siteName = "Bigjoe";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-[#171717] max-w-[600px] w-full mx-auto">
      <header className="border-b border-[#e5e5e5] py-6 px-6 md:px-12 mt-[20px]">
        <nav className="max-w-2xl mx-auto flex items-center justify-center">
          <div className="inline-flex items-center rounded-full border border-[#e5e5e5] bg-white p-1">
            <span className="rounded-full px-4 py-2 text-sm font-medium text-[#171717] bg-[#f5f5f5]">
              Index
            </span>
            <Link
              href="/blog"
              className="rounded-full px-4 py-2 text-sm font-medium text-[#737373] hover:text-[#171717] hover:bg-[#f5f5f5] transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/catalogue"
              className="rounded-full px-4 py-2 text-sm font-medium text-[#737373] hover:text-[#171717] hover:bg-[#f5f5f5] transition-colors"
            >
              Catalogue
            </Link>
          </div>
        </nav>
      </header>

      <main className="max-w-2xl mx-auto py-16 px-6 md:px-12">
        <h1 className="text-3xl font-semibold tracking-tight mb-6">
          hey, {siteName.split(" ")[0]} here!
        </h1>
        <p className="text-[15px] leading-[1.75] text-[#737373]">
          Welcome to my minimal corner of the web.
          <br/> I'm Joseph a Software developer with over 3 years of working experience. with a strong focus on innovation and open collaboration. Check out my{" "}
          <Link
            href="/blog"
            className="text-[#171717] font-medium hover:underline"
          >
            blog
          </Link>{" "}
          for posts on tech, productivity, and life updates.
        </p>

        <section className="mt-16">
          <h2 className="text-xl font-semibold tracking-tight mb-6">
            Experience
          </h2>

          <div className="space-y-10">
            <article>
              <h3 className="text-[15px] font-semibold text-[#171717]">
                Developer Relations Engineer
              </h3>
              <p className="mt-1 text-[13px] text-[#737373]">
                Superteam · Part-time · Nigeria · Remote
              </p>
              <p className="text-[13px] text-[#a3a3a3]">Apr 2023 – Present · 3 yrs</p>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#737373]">
                As a Developer Relations, I bridge the gap between developers and our
                platform, ensuring a seamless and engaging experience for our community.
              </p>
            </article>

            <article>
              <h3 className="text-[15px] font-semibold text-[#171717]">
                Developer Relation Engineer
              </h3>
              <p className="mt-1 text-[13px] text-[#737373]">
                Swarmarui · Contract · United States · Remote
              </p>
              <p className="text-[13px] text-[#a3a3a3]">Oct 2024 – Mar 2025 · 6 mos</p>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#737373]">
                Collaborated with the DevRel team to create educational content and
                demos for our Python SDK, helping developers build with our open-source
                tooling.
              </p>
            </article>

            <article>
              <h3 className="text-[15px] font-semibold text-[#171717]">
                Full Stack Engineer
              </h3>
              <p className="mt-1 text-[13px] text-[#737373]">
                DigiCask · Full-time · Remote
              </p>
              <p className="text-[13px] text-[#a3a3a3]">Jan 2022 – Aug 2024 · 2 yrs 8 mos</p>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#737373]">
                Founding full‑stack engineer responsible for building and shaping the core
                product, combining experience in React and Next.js with product-minded
                design decisions.
              </p>
            </article>

            <article>
              <h3 className="text-[15px] font-semibold text-[#171717]">
                Fullstack Blockchain Developer
              </h3>
              <p className="mt-1 text-[13px] text-[#737373]">
                Genesys Tech Hub · Internship · Enugu State, Nigeria · Hybrid
              </p>
              <p className="text-[13px] text-[#a3a3a3]">Mar 2022 – Apr 2024 · 2 yrs 2 mos</p>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#737373]">
                Built smart contracts and web3 dApps with Solidity, React, and Ether.js,
                focusing on secure, scalable on-chain applications.
              </p>
            </article>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-xl font-semibold tracking-tight ">
            Connect
          </h2>
          <p className="mt-6 text-[15px] leading-[1.75] text-[#737373]">
            Reach me at{" "}
            <a
              className="underline underline-offset-4 text-[#737373]"
              href="mailto:brian@b-r.io"
            >
              jcabanobi@gmail.com
            </a>{" "}
            or{" "}
            <a
              className="underline underline-offset-4  text-[#737373]"
              href="bigjoe12345"
            >
              Telegram
            </a>{" "}
            for business. Join my{" "}
            <a
              className="underline underline-offset-4 text-[#737373]"
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Discord
            </a>{" "}
            community or connect with me on the platforms below.
          </p>

          <ul className="mt-10 space-y-5">
            {[
              { label: "Instagram", href: "https://instagram.com" },
              { label: "YouTube", href: "https://youtube.com" },
              { label: "GitHub", href: "https://github.com" },
              { label: "Twitter", href: "https://twitter.com" },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] font-semibold text-[#737373] underline underline-offset-8  "
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
