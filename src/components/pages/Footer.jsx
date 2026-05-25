import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const footerLinks = [
  { name: "Home", href: "#" },
  { name: "Services", href: "#" },
  { name: "Portfolio", href: "#" },
  { name: "Testimonials", href: "#" },
  { name: "Contact", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#10275A] text-white">
      {/* glow bg */}
      <div className="pointer-events-none absolute -left-32 top-0 h-[320px] w-[320px] rounded-full bg-blue-400/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[320px] w-[320px] rounded-full bg-cyan-300/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 pb-8 pt-20">
        {/* top */}
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1fr_auto_auto] lg:items-start">
          {/* brand */}
          <div className="max-w-[480px]">
            <div className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                <span className="text-xl font-black tracking-[-0.05em]">C</span>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-[-0.04em]">
                  Codinza Tech Solution
                </h2>

                <p className="mt-1 text-sm text-blue-100/70">
                  Premium IT Solutions — Ranchi
                </p>
              </div>
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-blue-100/70">
              We build premium websites, software systems, ERP solutions, and
              digital experiences for modern businesses.
            </p>

            {/* social */}
            <div className="mt-7 flex gap-3">
              {[FaFacebookF, FaInstagram, FaLinkedinIn].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white/80 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/10 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
              Quick Links
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group inline-flex items-center gap-2 text-[15px] text-blue-100/75 transition-all duration-300 hover:gap-3 hover:text-white"
                >
                  {link.name}
                  <ArrowUpRight
                    size={14}
                    className="opacity-0 transition-all duration-300 group-hover:opacity-100"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
              Contact
            </h3>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyan-300">
                  <MapPin size={18} />
                </div>

                <p className="max-w-[260px] text-[14px] leading-relaxed text-blue-100/75">
                  Gopal Complex, 3rd Floor, Deputy Para, Ranchi, Jharkhand
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-cyan-300">
                  <Phone size={18} />
                </div>

                <p className="text-[14px] text-blue-100/75">+91 91229 22322</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-cyan-300">
                  <Mail size={18} />
                </div>

                <p className="text-[14px] text-blue-100/75">
                  codinza.tech@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* bottom */}
        <div className="flex flex-col gap-4 pt-7 text-sm text-blue-100/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Codinza Tech Solution. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-4">
            <span>🌐 www.codinza.com</span>
            <span>•</span>
            <span>Built with modern web technologies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
