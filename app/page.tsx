import Link from "next/link";

const stats = [
  { label: "Curated Collections", value: "2.5K+" },
  { label: "Verified Creators", value: "380" },
  { label: "Global Traders", value: "120K" }
];

const features = [
  {
    title: "Holographic Storefronts",
    description:
      "Launch immersive, three-dimensional showcases for your digital assets with real-time holographic previews."
  },
  {
    title: "Adaptive Pricing Engine",
    description:
      "Leverage AI-assisted pricing that senses market momentum and maximizes your conversion in seconds."
  },
  {
    title: "Quantum-Secure Trades",
    description:
      "Trade with confidence through quantum-encrypted contracts and verifiable provenance trails."
  }
];

const categories = [
  {
    name: "Metaverse Architecture",
    tagline: "Blueprints for immersive realities",
    accent: "from-neonPink/60 via-neonPink/10 to-neonPurple/20"
  },
  {
    name: "AI Companions",
    tagline: "Intuitive digital avatars",
    accent: "from-neonBlue/60 via-neonBlue/10 to-white/10"
  },
  {
    name: "Sonic Landscapes",
    tagline: "Spatial audio realms for creators",
    accent: "from-neonGreen/60 via-neonGreen/10 to-white/10"
  }
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-glow" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950" />
      <div className="absolute inset-0 -z-10 opacity-40 blur-3xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(255,91,239,0.45),transparent_35%),radial-gradient(circle_at_90%_10%,rgba(77,191,255,0.45),transparent_35%),radial-gradient(circle_at_50%_80%,rgba(159,123,255,0.45),transparent_30%)]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-32 pt-20 sm:pt-28 lg:px-8">
        <header className="flex flex-col gap-16">
          <div className="flex flex-col gap-6 text-center sm:text-left">
            <span className="self-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm font-medium uppercase tracking-[0.3em] text-white/70 shadow-glass-lg backdrop-blur">
              Neon Nexus Marketplace
            </span>
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Commerce engineered for the{" "}
              <span className="bg-gradient-to-r from-neonPink via-neonBlue to-neonGreen bg-clip-text text-transparent">
                next dimension
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-white/70 sm:mx-0">
              Discover a kaleidoscope of digital collectibles, immersive
              experiences, and AI-native services designed for the pioneers of
              tomorrow&apos;s economy.
            </p>
          </div>

          <div className="flex flex-col items-center justify-between gap-10 rounded-3xl border border-white/10 bg-white/5 px-8 py-6 shadow-glass-lg backdrop-blur-xl sm:flex-row sm:items-end">
            <div className="flex flex-col gap-3 text-center sm:text-left">
              <h2 className="text-2xl font-semibold text-white">
                Trade beyond imagination
              </h2>
              <p className="max-w-xl text-base text-white/70">
                Launch, discover, and transact in a marketplace where everything
                shines through high-fidelity glassmorphism interfaces and
                vibrant gradients.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#discover"
                className="rounded-full bg-gradient-to-r from-neonPink via-neonBlue to-neonGreen px-10 py-3 text-sm font-semibold uppercase tracking-widest text-slate-950 transition hover:shadow-[0_0_45px_-10px_rgba(143,105,255,0.7)]"
              >
                Explore Marketplace
              </Link>
              <Link
                href="#launch"
                className="rounded-full border border-white/30 bg-white/10 px-10 py-3 text-sm font-semibold uppercase tracking-widest text-white transition hover:border-white/60 hover:bg-white/20"
              >
                Launch Your Store
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-6 text-center sm:grid-cols-3 sm:text-left">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/10 bg-white/5 px-6 py-6 shadow-glass-lg backdrop-blur-xl"
              >
                <dd className="text-3xl font-semibold text-white">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-sm uppercase tracking-[0.3em] text-white/50">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </header>

        <section
          id="discover"
          className="grid gap-10 rounded-[40px] border border-white/10 bg-white/5 p-8 shadow-glass-lg backdrop-blur-2xl lg:grid-cols-[1.2fr_1fr]"
        >
          <div className="flex flex-col gap-6">
            <span className="text-sm uppercase tracking-[0.4em] text-white/60">
              Discover
            </span>
            <h2 className="text-3xl font-semibold text-white">
              Immerse yourself in luminescent experiences
            </h2>
            <p className="text-base leading-7 text-white/70">
              Our adaptive canvas recalibrates to your tastes, spotlighting
              visionary creators, limited releases, and interactive worlds. Each
              module shimmers with layered glass panels and luminous gradients
              tuned for maximum clarity.
            </p>
            <ul className="grid gap-4">
              {features.map((feature) => (
                <li
                  key={feature.title}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl transition hover:border-white/40"
                >
                  <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(255,91,239,0.35),transparent_65%),radial-gradient(circle_at_80%_20%,rgba(77,191,255,0.3),transparent_55%)]" />
                  </div>
                  <div className="relative flex flex-col gap-2">
                    <h3 className="text-xl font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-white/70">{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex flex-col gap-6 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6 text-white shadow-[0_25px_60px_-25px_rgba(101,255,201,0.4)] backdrop-blur-2xl">
            <div className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-neonPink/40 blur-3xl" />
            <div className="absolute -right-24 bottom-1/3 h-96 w-96 rounded-full bg-neonBlue/30 blur-3xl" />
            <div className="relative flex flex-col gap-4">
              <h3 className="text-2xl font-semibold">Marketplace Pulse</h3>
              <p className="text-sm text-white/70">
                Real-time trends across the nexus reflect the velocity of your
                collections.
              </p>
            </div>
            <div className="grid gap-4">
              {categories.map((category) => (
                <div
                  key={category.name}
                  className="rounded-3xl border border-white/10 bg-white/10 p-5 text-white/90 backdrop-blur-xl transition hover:border-white/30 hover:bg-white/20"
                >
                  <div
                    className={`rounded-2xl border border-white/20 bg-gradient-to-br ${category.accent} p-4`}
                  >
                    <p className="text-xs uppercase tracking-[0.4em] text-white/70">
                      {category.tagline}
                    </p>
                    <h4 className="mt-2 text-lg font-semibold text-white">
                      {category.name}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="#launch"
              className="relative mt-auto inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.4em] text-white transition hover:border-white/70 hover:bg-white/20"
            >
              Monitor Live Flux →
            </Link>
          </div>
        </section>

        <section
          id="launch"
          className="grid gap-8 rounded-[40px] border border-white/10 bg-white/5 p-10 shadow-glass-lg backdrop-blur-2xl lg:grid-cols-2"
        >
          <div className="flex flex-col gap-6">
            <span className="text-sm uppercase tracking-[0.4em] text-white/60">
              Launch
            </span>
            <h2 className="text-3xl font-semibold text-white">
              Build your luminous storefront in minutes
            </h2>
            <p className="text-base text-white/70">
              Drag-and-drop modular panels, configure adaptive lighting, and
              activate quantum-secure contracts. Your futuristic brand deserves
              a radiant stage.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6 text-sm text-white/70 backdrop-blur-xl">
                <span className="text-base font-semibold text-white">
                  01 · Sculpt
                </span>
                <p className="mt-2">
                  Generate immersive layouts with procedurally rendered, glassy
                  panels that respond to audience motion.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6 text-sm text-white/70 backdrop-blur-xl">
                <span className="text-base font-semibold text-white">
                  02 · Sync
                </span>
                <p className="mt-2">
                  Connect your AI assets, NFTs, spatial audio worlds, and
                  metaverse utilities instantly.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6 text-sm text-white/70 backdrop-blur-xl">
                <span className="text-base font-semibold text-white">
                  03 · Activate
                </span>
                <p className="mt-2">
                  Engage audiences with dynamic pricing, adaptive lighting, and
                  real-time community drops.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6 text-sm text-white/70 backdrop-blur-xl">
                <span className="text-base font-semibold text-white">
                  04 · Scale
                </span>
                <p className="mt-2">
                  Expand across galaxies with multilingual, multi-currency
                  support and analytics that predict your next surge.
                </p>
              </div>
            </div>
            <Link
              href="#"
              className="inline-flex w-fit items-center justify-center rounded-full bg-gradient-to-r from-neonBlue via-neonPink to-neonGreen px-8 py-3 text-sm font-semibold uppercase tracking-[0.4em] text-slate-950 transition hover:shadow-[0_0_50px_-15px_rgba(77,191,255,0.8)]"
            >
              Activate Creator Mode
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-[0_45px_90px_-40px_rgba(159,123,255,0.6)] backdrop-blur-2xl">
            <div className="absolute inset-0 bg-[conic-gradient(from_180deg_at_50%_50%,rgba(255,91,239,0.35),rgba(77,191,255,0.25),rgba(159,123,255,0.35),rgba(255,91,239,0.35))] opacity-60 blur-2xl" />
            <div className="relative grid gap-4 p-8 text-white">
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">
                  Live Flux
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  +312% engagement
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
                  <p className="text-xs uppercase tracking-[0.4em] text-white/60">
                    Neural Reach
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">84%</p>
                </div>
                <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
                  <p className="text-xs uppercase tracking-[0.4em] text-white/60">
                    Conversion Uplift
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">+126%</p>
                </div>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">
                  Pulse Stream
                </p>
                <p className="mt-2 text-sm text-white/70">
                  “Since activating, our cosmic storefront sold out in 48 hours.
                  The immersive flows keep audiences entranced.”
                </p>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">
                  Trusted by
                </p>
                <div className="mt-3 flex flex-wrap gap-3 text-sm text-white/70">
                  <span className="rounded-full border border-white/20 px-3 py-1">
                    Hyperloop Studios
                  </span>
                  <span className="rounded-full border border-white/20 px-3 py-1">
                    Fluxwave Labs
                  </span>
                  <span className="rounded-full border border-white/20 px-3 py-1">
                    Stellar Atlas
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer className="relative mt-24 border-t border-white/10 bg-slate-950/70 py-10 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 text-center text-white/60 sm:flex-row sm:items-center sm:justify-between sm:text-left lg:px-8">
          <div className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-[0.3em] text-white/50">
              Neon Nexus Marketplace
            </span>
            <p className="text-sm text-white/60">
              A radiant marketplace for digital dreamers, innovators, and
              pioneers of the luminous economy.
            </p>
          </div>
          <div className="flex items-center justify-center gap-4 text-sm">
            <Link
              href="#"
              className="rounded-full border border-white/20 px-4 py-2 text-white/70 transition hover:border-white/60 hover:text-white"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="rounded-full border border-white/20 px-4 py-2 text-white/70 transition hover:border-white/60 hover:text-white"
            >
              Terms
            </Link>
            <Link
              href="#"
              className="rounded-full border border-white/20 px-4 py-2 text-white/70 transition hover:border-white/60 hover:text-white"
            >
              Support
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
