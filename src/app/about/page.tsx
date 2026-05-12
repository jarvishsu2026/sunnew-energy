import { Users, Globe, Award } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-3">About Sunnew Energy</h1>
        <p className="text-zinc-600 dark:text-zinc-400">Powering Africa, Connecting Lives — Our mission is to bring reliable energy and connectivity to homes and businesses across South Africa.</p>
      </div>

      <div className="space-y-8">
        <div className="bg-zinc-100 dark:bg-zinc-900 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">Our Story</h2>
          <div className="space-y-3 text-zinc-600 dark:text-zinc-400">
            <p>Founded in South Africa, Sunnew Energy was born from a simple observation: too many homes and businesses across Africa still struggle with unreliable power and internet connectivity.</p>
            <p>We set out to change that. By combining solar energy solutions with professional ISP equipment supply and installation, we help our clients become more energy-independent and better connected.</p>
            <p>Today, we serve customers across Gauteng and beyond, providing everything from a single solar panel to complete telecom infrastructure deployments.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Users, stat: "500+", label: "Customers Served" },
            { icon: Globe, stat: "3", label: "Provinces Covered" },
            { icon: Award, stat: "5+", label: "Years Experience" },
          ].map(item => (
            <div key={item.label} className="bg-zinc-100 dark:bg-zinc-900 rounded-xl p-6 text-center">
              <item.icon className="w-8 h-8 text-amber-500 mx-auto mb-3" />
              <p className="text-3xl font-bold text-amber-600">{item.stat}</p>
              <p className="text-sm text-zinc-500 mt-1">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-zinc-100 dark:bg-zinc-900 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {["Reliability — We deliver what we promise, every time", "Quality — Only the best products and workmanship", "Affordability — Solar and connectivity for every budget", "Support — We're here before, during, and after the sale"].map(v => (
              <div key={v} className="flex items-start gap-3 text-zinc-700 dark:text-zinc-300">
                <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                <span>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}