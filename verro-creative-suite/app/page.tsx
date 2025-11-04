import Link from "next/link";
import Section from "@/components/Section";
import JsonLdHome from "@/components/JsonLd";

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-12">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl graffiti-title leading-tight">
              Create Everything.<br/>From One Suite.
            </h1>
            <p className="mt-4 text-white/85">
              AI writing, video clip generation, thumbnail design, and cross‑platform post scheduling — unified in a neon‑clean workflow.
            </p>
            <div className="mt-6 flex gap-4">
              <Link href="/writing" className="px-5 py-3 rounded-2xl bg-brand.mag text-black font-semibold shadow-mag">Start Writing</Link>
              <Link href="/video" className="px-5 py-3 rounded-2xl bg-brand.aqua text-black font-semibold shadow-neon">Generate Clips</Link>
            </div>
            <p className="mt-3 text-xs text-white/60">No credit card required • SEO‑ready</p>
          </div>
          <div className="card neon-border">
            <video className="w-full rounded-xl" autoPlay muted loop playsInline>
              <source src="/hero-loop.mp4" type="video/mp4" />
            </video>
            <p className="text-sm text-white/70 mt-2">Demo preview of the Verro Creative Suite pipeline.</p>
          </div>
        </div>
      </section>

      <Section title="What you can do" subtitle="Four power modules, one flow.">
        <FeatureCard title="AI Writing Studio" href="/writing" desc="Scripts, hooks, blogs, ads, captions, and brand voice cloning." />
        <FeatureCard title="Video Clip Generator" href="/video" desc="Auto captions, cut detection, beat sync, intro/outro templates." />
        <FeatureCard title="Thumbnail Lab" href="/thumbnails" desc="CTR-optimized layouts, face pop, outline glow, background remove." />
        <FeatureCard title="Smart Scheduler" href="/scheduler" desc="Plan, auto-optimize times, rewrite captions per platform." />
        <FeatureCard title="Templates" href="/blog" desc="Copy-and-paste hooks, ads, scripts, carousels." />
        <FeatureCard title="Analytics" href="/blog" desc="Track performance with simple dashboards." />
      </Section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="card">
          <h3 className="text-2xl graffiti-title mb-2">SEO, built-in</h3>
          <ul className="list-disc pl-6 space-y-1 text-white/90">
            <li>Open Graph & Twitter cards</li>
            <li>JSON‑LD structured data (SoftwareApplication)</li>
            <li>Automatic sitemap & robots</li>
            <li>Canonical URLs & clean metadata</li>
          </ul>
        </div>
      </section>
      <JsonLdHome />
    </>
  );
}

function FeatureCard({ title, desc, href }:{ title:string; desc:string; href:string }){
  return (
    <a href={href} className="card hover:translate-y-[-2px]">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-white/80 mt-2">{desc}</p>
      <span className="inline-block mt-4 text-brand.aqua">Open →</span>
    </a>
  );
}
