import {
  Globe,
  Building2,
  HeartHandshake,
  ShoppingBag,
  Hospital,
  Boxes,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";

const projects = [
  {
    category: "Real Estate",
    title: "Churuwala Properties",
    desc: "Property listing & management website for a leading real estate firm in Jharkhand.",
    icon: Building2,
    gradient: "from-amber-100 via-white to-blue-50",
    link: "#",
  },
  {
    category: "NGO / Social",
    title: "Sarathi Utthan Seva Trust",
    desc: "Donation & awareness portal for a social service trust dedicated to community upliftment.",
    icon: HeartHandshake,
    gradient: "from-emerald-100 via-white to-blue-50",
    link: "#",
  },
  {
    category: "Web Development",
    title: "TechMart E-Commerce",
    desc: "Full-featured online store with product management, cart, and payment integration.",
    icon: ShoppingBag,
    gradient: "from-blue-100 via-white to-indigo-50",
    link: "#",
  },
  {
    category: "Software Development",
    title: "HealthPlus HMS",
    desc: "Hospital management system with patient records, appointments, and billing.",
    icon: Hospital,
    gradient: "from-violet-100 via-white to-blue-50",
    link: "#",
  },
  {
    category: "ERP & CRM",
    title: "GreenLeaf ERP",
    desc: "Complete ERP solution for inventory, HR, and finance management.",
    icon: Boxes,
    gradient: "from-sky-100 via-white to-cyan-50",
    link: "#",
  },
  {
    category: "Software Development",
    title: "Bright Academy SMS",
    desc: "School management system with attendance, fees, and academic tracking.",
    icon: GraduationCap,
    gradient: "from-indigo-100 via-white to-blue-50",
    link: "#",
  },
];

export default function PortfolioSection() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] px-6 py-24">
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-blue-200/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-[420px] w-[420px] rounded-full bg-cyan-200/40 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1280px]">
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
            Our Work
          </p>

          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.05] tracking-[-0.05em] text-slate-950">
            Featured Portfolio
          </h2>

          <p className="mx-auto mt-2 max-w-[560px] text-[17px] leading-relaxed text-slate-500">
            A glimpse of the projects we’ve built for our clients.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                key={project.title}
                className="group overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_24px_70px_rgba(37,99,235,0.14)]"
              >
                <div
                  className={`relative flex h-[155px] flex-col items-center justify-center bg-gradient-to-br ${project.gradient}`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.12),transparent_55%)]" />

                  <div className="relative z-10 flex flex-col items-center">
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/60 text-blue-500 shadow-sm backdrop-blur-md transition-all duration-300 group-hover:scale-110">
                      <Icon size={30} strokeWidth={1.8} />
                    </div>

                    <span className="rounded-full border border-blue-200 bg-blue-50/80 px-4 py-1 text-xs font-medium text-blue-500 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-extrabold tracking-[-0.04em] text-slate-950">
                    {project.title}
                  </h3>

                  <p className="mt-2 min-h-[48px] text-[14px] leading-relaxed text-slate-500">
                    {project.desc}
                  </p>

                  <a
                    href={project.link}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm font-semibold text-blue-600 transition-all duration-300 hover:gap-3 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                  >
                    <Globe size={16} />
                    Live Preview
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
