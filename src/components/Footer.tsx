import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const socialLinks = [
  { name: "Facebook", href: "#", icon: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
  { name: "LinkedIn", href: "#", icon: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
];

export default function Footer() {
  return (
    <footer className="bg-zinc-900 dark:bg-zinc-950 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <svg className="w-7 h-7 text-amber-500" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="font-bold text-lg text-white">Sunnew Energy</span>
            </Link>
            <p className="text-sm text-zinc-400">Powering Africa, Connecting Lives. Your trusted partner for solar solutions and ISP equipment.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-3">Quick Links</h3>
            <ul className="space-y-2">
              {["Home", "Services", "Shop", "About", "Contact"].map(item => (
                <li key={item}><Link href={item === "Home" ? "/" : `/${item.toLowerCase()}`} className="text-sm text-zinc-400 hover:text-amber-500 transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-3">Services</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>Solar Solutions</li>
              <li>Telecom Infrastructure</li>
              <li>ISP Equipment</li>
              <li>Installation & Support</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-3">Contact Us</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" /><span>12 Copper Road, Randburg, Gauteng</span></li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-amber-500 flex-shrink-0" /><a href="tel:+27871525695" className="hover:text-amber-500">087 152 5695</a></li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-amber-500 flex-shrink-0" /><a href="mailto:info@sunnewenergy.co.za" className="hover:text-amber-500">info@sunnewenergy.co.za</a></li>
              <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-amber-500 flex-shrink-0" /><span>Mon-Fri: 8am - 5pm</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-zinc-500">© 2025 Sunnew Energy. All rights reserved.</p>
          <div className="flex gap-4">
            {socialLinks.map(s => (
              <a key={s.name} href={s.href} className="text-zinc-500 hover:text-amber-500 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d={s.icon} /></svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}