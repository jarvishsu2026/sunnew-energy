import { Sun, Wifi, Zap, Shield, Battery, Radio, CheckCircle } from "lucide-react";

const services = [
  {
    icon: Sun,
    title: "Solar Solutions",
    desc: "Complete solar power systems for homes and businesses. From panel installation to off-grid battery storage.",
    features: ["Solar panel installation", "Inverter & battery systems", "Off-grid & hybrid setups", "Maintenance & monitoring"],
    price: "From R8,999"
  },
  {
    icon: Wifi,
    title: "Telecom Infrastructure",
    desc: "Enterprise-grade fiber optic and GPON solutions. Build reliable networks that scale with your business.",
    features: ["GPON OLT & ONU equipment", "Fiber optic cabling", "Network design & consultation", "ISP infrastructure setup"],
    price: "Project-based"
  },
  {
    icon: Radio,
    title: "ISP Equipment Supply",
    desc: "Professional-grade routers, access points, SFP modules, and accessories. Everything your network needs.",
    features: ["GPON ONUs & routers", "Outdoor WiFi access points", "SFP modules & cables", "Network accessories"],
    price: "From R450"
  },
  {
    icon: Shield,
    title: "Installation & Support",
    desc: "Expert installation, configuration, and ongoing technical support. Your network, our expertise.",
    features: ["Professional installation", "Configuration & optimization", "24/7 technical support", "Ongoing maintenance"],
    price: "Service-based"
  },
];

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-3">Our Services</h1>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">Comprehensive solutions for solar energy, telecom infrastructure, and ISP operations. Powering Africa, connecting lives.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((s) => (
          <div key={s.title} className="bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-amber-500/10 rounded-xl">
                <s.icon className="w-8 h-8 text-amber-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{s.title}</h3>
                <p className="text-amber-600 font-semibold text-sm mt-1">{s.price}</p>
              </div>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">{s.desc}</p>
            <ul className="space-y-2">
              {s.features.map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold text-zinc-900 mb-2">Need a Custom Solution?</h2>
        <p className="text-zinc-800 mb-4">Contact us for a free consultation and tailored quote for your project.</p>
        <a href="/contact" className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-950 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
          Get in Touch
        </a>
      </div>
    </div>
  );
}