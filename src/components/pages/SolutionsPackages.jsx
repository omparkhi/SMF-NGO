import { useState } from "react";
import {
  Globe,
  LayoutDashboard,
  ShoppingBag,
  Building2,
  Check,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Smartphone,
  Search,
  Palette,
  CalendarCheck,
  Sparkles,
} from "lucide-react";

const packages = [
  {
    id: "static",
    title: "Static Website",
    subtitle:
      "Fast, beautiful presence for clinics, restaurants & professionals",
    price: "₹3,999",
    icon: Globe,
    badge: "Starter",
    featured: false,
    features: [
      "Up to 5 Pages",
      "Custom Design",
      "Contact Form + Map",
      "Mobile Responsive",
      "Basic SEO Setup",
      "1 Year Free Support",
    ],
  },
  {
    id: "dynamic",
    title: "Dynamic Website",
    subtitle: "CMS-powered with admin panel for real estate, agencies & brands",
    price: "₹9,999",
    icon: LayoutDashboard,
    badge: "Most Popular",
    featured: true,
    features: [
      "Unlimited Pages + Blog",
      "Admin Dashboard",
      "Database + User Mgmt",
      "Custom Forms & Enquiry",
      "Advanced SEO + Speed",
      "3rd-Party Integrations",
      "1 Year Free Support",
    ],
  },
  {
    id: "ecommerce",
    title: "E-Commerce Store",
    subtitle: "Full-featured shop with payment gateway & order management",
    price: "₹14,999",
    icon: ShoppingBag,
    badge: "Growth",
    featured: false,
    features: [
      "Product Catalogue + Filters",
      "Cart & Smooth Checkout",
      "Razorpay / UPI Integration",
      "Order & Inventory Mgmt",
      "Coupons & Wishlist",
      "Sales Analytics",
    ],
  },
];

const trustItems = [
  { label: "Mobile Responsive", icon: Smartphone, pct: 100 },
  { label: "SEO Ready", icon: Search, pct: 95 },
  { label: "Secure & Encrypted", icon: ShieldCheck, pct: 100 },
  { label: "Fast Delivery", icon: Zap, pct: 90 },
  { label: "Custom Design", icon: Palette, pct: 100 },
  { label: "1 Year Support", icon: CalendarCheck, pct: 100 },
];

function AnimatedBar({ pct }) {
  return (
    <div className="mt-1.5 h-[3px] overflow-hidden rounded-full bg-slate-200">
      <div
        className="h-full rounded-full bg-blue-600 transition-[width] duration-1000 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function PackageCard({ item }) {
  const [hovered, setHovered] = useState(false);
  const Icon = item.icon;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative flex h-full flex-col rounded-[28px] ${
        item.featured
          ? "bg-[linear-gradient(135deg,#6366f1,#3b82f6,#06b6d4,#6366f1)] bg-[length:300%_300%] p-[2px] animate-[gradientShift_4s_ease_infinite]"
          : ""
      }`}
    >
      <div
        className={`group relative z-10 flex flex-1 flex-col overflow-hidden p-7 transition-all duration-300 ${
          item.featured
            ? "rounded-[26px] bg-[linear-gradient(160deg,#0f172a_0%,#1e1b4b_45%,#1e3a8a_100%)] text-white shadow-[0_32px_80px_rgba(99,102,241,0.35),0_8px_24px_rgba(0,0,0,0.12)]"
            : "rounded-[28px] border border-slate-200 bg-white shadow-[0_4px_24px_rgba(15,23,42,0.06)] hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-[0_24px_64px_rgba(37,99,235,0.14)]"
        } ${hovered && item.featured ? "-translate-y-2 scale-[1.01]" : ""}`}
      >
        {item.featured && (
          <>
            <div className="pointer-events-none absolute -bottom-20 -right-16 h-[280px] w-[280px] rounded-full bg-indigo-500/40 blur-[80px]" />
            <div className="pointer-events-none absolute -left-8 top-5 h-[160px] w-[160px] rounded-full bg-cyan-400/25 blur-[70px]" />
          </>
        )}

        <div className="relative z-10 flex flex-1 flex-col">
          <div className="mb-7 flex items-center justify-between gap-4">
            <div
              className={`flex h-[54px] w-[54px] items-center justify-center rounded-2xl border ${
                item.featured
                  ? "border-white/20 bg-white/10 text-white backdrop-blur-md"
                  : "border-blue-200 bg-blue-50 text-blue-600"
              }`}
            >
              <Icon size={26} />
            </div>

            <span
              className={`inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] ${
                item.featured
                  ? "border-white/20 bg-white/15 text-white"
                  : "border-blue-200 bg-blue-50 text-blue-600"
              }`}
            >
              {item.featured && <Sparkles size={10} />}
              {item.badge}
            </span>
          </div>

          <h3
            className={`mb-2 text-[22px] font-bold leading-tight tracking-[-0.04em] ${
              item.featured ? "text-slate-50" : "text-slate-900"
            }`}
          >
            {item.title}
          </h3>

          <p
            className={`mb-6 text-[13.5px] leading-relaxed ${
              item.featured ? "text-slate-100/60" : "text-slate-500"
            }`}
          >
            {item.subtitle}
          </p>

          <div className="mb-6">
            <p
              className={`mb-1 text-[11px] font-semibold uppercase tracking-[0.06em] ${
                item.featured ? "text-white/40" : "text-slate-400"
              }`}
            >
              Starting at
            </p>

            <p
              className={`text-[42px] font-extrabold leading-none tracking-[-0.06em] ${
                item.featured ? "text-white" : "text-slate-900"
              }`}
            >
              {item.price}
            </p>

            <p
              className={`mt-1 text-xs ${
                item.featured ? "text-white/35" : "text-slate-400"
              }`}
            >
              One-time · delivery in{" "}
              {item.id === "static"
                ? "7–10"
                : item.id === "dynamic"
                  ? "14–18"
                  : "21–28"}{" "}
              days
            </p>
          </div>

          <div
            className={`mb-5 h-px ${
              item.featured ? "bg-white/10" : "bg-slate-100"
            }`}
          />

          <ul className="flex flex-1 flex-col gap-2.5">
            {item.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2.5">
                <span
                  className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border ${
                    item.featured
                      ? "border-indigo-400/50 bg-indigo-500/40"
                      : "border-blue-200 bg-blue-50"
                  }`}
                >
                  <Check
                    size={10}
                    strokeWidth={3}
                    className={
                      item.featured ? "text-indigo-200" : "text-blue-600"
                    }
                  />
                </span>

                <span
                  className={`text-[13px] font-medium ${
                    item.featured ? "text-slate-50/80" : "text-slate-700"
                  }`}
                >
                  {feature}
                </span>
              </li>
            ))}
          </ul>

          <button
            className={`mt-7 flex w-full items-center justify-center gap-1.5 rounded-[14px] px-5 py-3.5 text-[13px] font-bold text-white transition-all duration-300 hover:gap-3 hover:opacity-90 ${
              item.featured
                ? "bg-[linear-gradient(135deg,#6366f1,#3b82f6)] shadow-[0_8px_28px_rgba(99,102,241,0.45)]"
                : "bg-slate-900"
            }`}
          >
            Get Started <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SolutionsPackages() {
  return (
    <section className="relative overflow-hidden bg-white padding">
      {/* <style>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes floatBlob {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.03); }
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.5); }
        }
      `}</style> */}

      {/* <div className="pointer-events-none absolute -left-44 -top-40 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,#dbeafe_0%,transparent_70%)] opacity-70 animate-[floatBlob_9s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute -right-28 top-[300px] h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,#e0e7ff_0%,transparent_70%)] opacity-60 animate-[floatBlob_11s_ease-in-out_infinite_reverse]" />
      <div className="pointer-events-none absolute bottom-16 left-[38%] h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,#bfdbfe_0%,transparent_70%)] opacity-50 animate-[floatBlob_13s_ease-in-out_infinite_1.5s]" /> */}

      <div className="relative z-10 mx-auto max-w-[1200px]">
        <div className="mb-14 text-center">
          {/* <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5"> */}
          {/* <span className="h-[7px] w-[7px] rounded-full bg-blue-600 animate-[pulseDot_2s_ease-in-out_infinite]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-blue-600">
              Solutions Packages
            </span> */}
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
            Solutions Packages
          </p>

          <h2 className="mx-auto mb-4 max-w-[760px] text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.04em] text-slate-900">
            From Startup Websites To{" "}
            <span className="bg-[linear-gradient(135deg,#2563eb_0%,#7c3aed_60%,#06b6d4_100%)] bg-clip-text text-transparent">
              Enterprise Systems
            </span>
          </h2>

          <p className="mx-auto max-w-[540px] text-[17px] leading-relaxed text-slate-500">
            Flexible digital solutions designed for businesses at every stage of
            growth.
          </p>
        </div>

        <div className="mb-14 flex flex-wrap justify-center gap-x-4 gap-y-2">
          {[
            { label: "1 Year Support", icon: CalendarCheck },
            { label: "Mobile Responsive", icon: Smartphone },
            { label: "SEO Ready", icon: Search },
            { label: "Fast Delivery", icon: Zap },
            { label: "Secure", icon: ShieldCheck },
            { label: "Custom Design", icon: Palette },
          ].map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-600"
            >
              <Icon size={13} className="text-blue-600" />
              {label}
            </div>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {packages.map((item) => (
            <div key={item.id} className={item.featured ? "lg:row-span-2" : ""}>
              <PackageCard item={item} />
            </div>
          ))}

          <div className="group relative overflow-hidden rounded-[28px] border border-indigo-200 bg-[linear-gradient(135deg,#f8fbff_0%,#eef2ff_60%,#f0f9ff_100%)] p-9 shadow-[0_8px_32px_rgba(99,102,241,0.08)] transition-all duration-500 hover:-translate-y-1 hover:border-indigo-400 hover:shadow-[0_24px_70px_rgba(99,102,241,0.18)] lg:col-span-2">
            <div className="pointer-events-none absolute -right-20 -top-24 h-[300px] w-[300px] rounded-full bg-indigo-200/70 blur-[80px]" />

            <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center">
              <div className="min-w-0 flex-1">
                <div className="mb-5 flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#4f46e5,#2563eb)] text-white shadow-[0_12px_32px_rgba(79,70,229,0.35)]">
                  <Building2 size={26} />
                </div>

                <h3 className="mb-2.5 text-[26px] font-extrabold tracking-[-0.04em] text-indigo-950">
                  Enterprise ERP / Custom Software
                </h3>

                <p className="mb-5 max-w-[480px] text-[14.5px] leading-relaxed text-slate-500">
                  Fully tailored business systems — ERP, CRM, hospital
                  management, billing software, and automation built exactly
                  around your workflow.
                </p>

                <div className="mb-6 flex flex-wrap gap-1.5">
                  {[
                    "Multi-role Access",
                    "Reports & Analytics",
                    "API Integrations",
                    "Cloud Hosted",
                    "Training Included",
                    "Priority Maintenance",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-indigo-200 bg-indigo-100 px-3 py-1 text-[11px] font-semibold text-indigo-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mb-6">
                  <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-indigo-300">
                    Pricing
                  </p>
                  <p className="text-4xl font-extrabold leading-none tracking-[-0.05em] text-indigo-700">
                    Custom Pricing
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Tailored quote after free consultation
                  </p>
                </div>

                <button className="inline-flex items-center gap-2 rounded-[14px] bg-[linear-gradient(135deg,#4f46e5,#2563eb)] px-6 py-3.5 text-[13px] font-bold text-white shadow-[0_8px_24px_rgba(79,70,229,0.35)] transition-all duration-300 hover:gap-3 hover:shadow-[0_12px_32px_rgba(79,70,229,0.45)]">
                  Book Free Consultation <ArrowUpRight size={15} />
                </button>
              </div>

              <div className="w-full shrink-0 rounded-[20px] border border-indigo-100 bg-white p-5 shadow-[0_16px_48px_rgba(15,23,42,0.08)] md:w-[220px]">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-950">
                    Business System
                  </span>
                  <span className="rounded-full border border-green-200 bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-600">
                    ● Live
                  </span>
                </div>

                {[
                  { label: "CRM", pct: 78, color: "bg-indigo-600" },
                  { label: "Inventory", pct: 62, color: "bg-sky-500" },
                  { label: "Billing", pct: 91, color: "bg-violet-600" },
                ].map((item) => (
                  <div key={item.label} className="mb-3">
                    <div className="mb-1 flex justify-between text-[11px] font-semibold text-slate-700">
                      <span>{item.label}</span>
                      <span>{item.pct}%</span>
                    </div>

                    <div className="h-[5px] overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}

                <div className="mt-4 grid grid-cols-2 gap-2">
                  {[
                    { label: "ERP", sub: "Operations" },
                    { label: "HRM", sub: "HR & Payroll" },
                  ].map((card) => (
                    <div
                      key={card.label}
                      className="rounded-xl bg-violet-50 p-3"
                    >
                      <p className="text-base font-extrabold text-indigo-700">
                        {card.label}
                      </p>
                      <p className="mt-0.5 text-[10px] text-slate-400">
                        {card.sub}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-[0_4px_24px_rgba(15,23,42,0.06)]">
            <h3 className="mb-6 text-lg font-extrabold tracking-[-0.03em] text-slate-900">
              Included With Every Package
            </h3>

            <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-2">
              {trustItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <div className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] bg-blue-50 text-blue-600">
                        <Icon size={15} />
                      </div>
                      <span className="text-xs font-semibold text-slate-700">
                        {item.label}
                      </span>
                    </div>

                    <AnimatedBar pct={item.pct} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-amber-200 bg-[linear-gradient(135deg,#fffbeb,#fefce8)] px-5 py-3.5 text-center text-[13px] font-medium leading-relaxed text-amber-800">
          <strong>Note:</strong> Prices shown are starting prices only. Domain,
          hosting, payment gateway & advanced custom features may cost extra
          based on requirements.
        </div>
      </div>
    </section>
  );
}
