import {
  Globe,
  Search,
  Palette,
  Megaphone,
  Share2,
  Database,
  Workflow,
  ShoppingBag,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { ShineBorder } from "../common/ShineBorder";

const services = [
  {
    title: "Website Development",
    desc: "Fast, mobile-friendly websites that make your business look professional.",
    icon: Globe,
  },
  {
    title: "Google Ranking",
    desc: "Help customers find your business on Google when they search nearby.",
    icon: Search,
  },
  {
    title: "Branding",
    desc: "Logo, colors, and design system that makes your business look premium.",
    icon: Palette,
  },
  {
    title: "Google Ads",
    desc: "Get more calls, leads, and enquiries through targeted advertising.",
    icon: Megaphone,
  },
  {
    title: "Social Media",
    desc: "Content and creatives that build trust and attract local customers.",
    icon: Share2,
  },
  {
    title: "Business Software",
    desc: "Custom dashboards, billing, booking, inventory, and admin systems.",
    icon: Database,
  },
  {
    title: "Automation",
    desc: "Automate WhatsApp replies, enquiries, follow-ups, and reports.",
    icon: Workflow,
  },
  {
    title: "Online Store",
    desc: "Sell products online with payments, orders, delivery, and tracking.",
    icon: ShoppingBag,
  },
];

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-white py-15">
      {/* <div className="absolute left-[-10%] top-20 h-[360px] w-[360px] rounded-full bg-blue-200/40 blur-[120px]" />
      <div className="absolute right-[-10%] bottom-10 h-[360px] w-[360px] rounded-full bg-cyan-200/40 blur-[120px]" /> */}

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
            Our Services
          </p>

          <h2 className="text-4xl font-bold tracking-[-0.05em] text-[#0B1020] sm:text-5xl">
            Everything your business needs to grow online
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            We help local businesses get more customers with websites,
            marketing, branding, automation, and business software.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-[24px] border border-slate-200 bg-white px-7 py-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(37,99,235,0.10)]"
              >
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:scale-105">
                      <Icon size={20} strokeWidth={2.2} />
                    </div>

                    <div className="flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-blue-600">
                      <CheckCircle2 size={11} />
                      Premium
                    </div>
                  </div>

                  <div className="mt-5">
                    <h3 className="text-[17px] font-bold tracking-[-0.03em] text-[#0B1020]">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <button className="group inline-flex items-center gap-2 rounded-full bg-[#0B1020] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-4 hover:bg-blue-600">
            Discuss Your Project
            <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
