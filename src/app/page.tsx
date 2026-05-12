import Link from "next/link";
import { ArrowRight, Sun, Wifi, Zap, Shield, Battery, Radio } from "lucide-react";

const services = [
  { icon: Sun, title: "Solar Solutions", desc: "Panel installation, off-grid systems, battery storage. Reliable power for homes and businesses." },
  { icon: Wifi, title: "Telecom Infrastructure", desc: "GPON fiber, OLT/ONU equipment, structured cabling. Enterprise-grade connectivity." },
  { icon: Radio, title: "ISP Equipment", desc: "Routers, access points, SFP modules, and accessories. Everything you need to connect." },
  { icon: Shield, title: "Installation & Support", desc: "Professional setup, configuration, and ongoing technical support. Your network, our expertise." },
];

const featuredProducts = [
  { name: "IIIF150 Air3S", price: "R2,499", desc: "Rugged 5G tablet for field pros", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80" },
  { name: "C-DATA GPON ONU", price: "R899", desc: "High-speed fiber optic terminal", img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&q=80" },
  { name: "Solar Panel 400W", price: "R3,499", desc: "Premium monocrystalline panel", img: "https://images.unsplash.com/photo-1509391366360-2e959784a267?w=400&q=80" },
];

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 dark:from-black dark:via-zinc-950 dark:to-black text-white py-24 px-4">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500 via-transparent to-transparent" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-400 px-4 py-2 rounded-full text-sm font-medium">
            ☀️ Powering Africa, Connecting Lives
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Solar Solutions &<br />
            <span className="text-amber-500">ISP Infrastructure</span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            South Africa's trusted partner for solar energy systems, fiber optic networks, and professional ISP equipment. From panels to portals — we've got you covered.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-zinc-900 font-semibold px-6 py-3 rounded-lg transition-colors">
              Shop Now <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/services" className="inline-flex items-center justify-center gap-2 border border-zinc-700 hover:border-amber-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">What We Offer</h2>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2">Comprehensive solutions for homes, businesses, and ISPs</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div key={s.title} className="bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 hover:border-amber-500/50 transition-colors group">
              <s.icon className="w-10 h-10 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-lg mb-2 text-zinc-900 dark:text-white">{s.title}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Featured Products</h2>
          <Link href="/shop" className="text-amber-500 hover:text-amber-600 text-sm font-medium flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProducts.map((p) => (
            <Link key={p.name} href="/shop" className="group">
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden hover:border-amber-500/50 transition-colors">
                <div className="aspect-square bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-zinc-900 dark:text-white">{p.name}</h3>
                  <p className="text-sm text-zinc-500 mt-1">{p.desc}</p>
                  <p className="text-amber-600 font-bold mt-2">{p.price}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-amber-500 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-zinc-900">Ready to Power Your Business?</h2>
          <p className="text-zinc-800 mt-2 mb-6">Get in touch for a free consultation and custom quote</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-950 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}