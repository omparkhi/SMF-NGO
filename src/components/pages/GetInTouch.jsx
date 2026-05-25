import {
  ArrowUpRight,
  MessageCircle,
  Phone,
  Mail,
  User,
  BriefcaseBusiness,
  CheckCircle2,
  Send,
} from "lucide-react";

const trustItems = ["Fast Response", "WhatsApp Support", "Free Consultation"];

export default function GetInTouch() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-20">
      <div className="pointer-events-none absolute -left-44 top-10 h-[420px] w-[420px] rounded-full bg-blue-200/40 blur-[130px]" />
      <div className="pointer-events-none absolute -right-44 bottom-0 h-[420px] w-[420px] rounded-full bg-cyan-200/40 blur-[130px]" />

      <div className="relative z-10 mx-auto grid max-w-[1180px] gap-10 rounded-[36px] border border-slate-200 bg-white/70 p-6 shadow-[0_20px_70px_rgba(15,23,42,0.06)] backdrop-blur-xl md:p-10 lg:grid-cols-[0.9fr_1fr] lg:items-center">
        {/* Left */}
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
            Get In Touch
          </p>

          <h2 className="max-w-[560px] text-[clamp(30px,5vw,50px)] font-bold leading-[1.05] tracking-[-0.05em] text-slate-900">
            Start Your Project Today
          </h2>

          <p className="mt-3 max-w-[500px] text-[17px] leading-relaxed text-slate-500">
            Let’s build something modern, scalable, and business-focused. Share
            your idea and we’ll guide you with the right solution.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {trustItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700"
              >
                <CheckCircle2 size={16} />
                {item}
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://wa.me/919122922322"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#16A34A] px-6 py-4 text-sm font-bold text-white shadow-[0_14px_35px_rgba(22,163,74,0.25)] transition-all duration-300 hover:-translate-y-1 hover:gap-4 hover:bg-[#15803D]"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
              <ArrowUpRight size={17} />
            </a>

            <a
              href="mailto:Codinza.tech@gmail.com"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-800 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:text-blue-600"
            >
              <Mail size={18} />
              Email Us
            </a>
          </div>

          <div className="mt-8 grid gap-3 text-sm text-slate-500 sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-blue-600" />
              +91 91229 22322
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} className="text-blue-600" />
              Codinza.tech@gmail.com
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(37,99,235,0.10)]">
          <div className="pointer-events-none absolute -right-20 -top-20 h-[220px] w-[220px] rounded-full bg-blue-200/50 blur-[90px]" />

          <div className="relative z-10">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-extrabold tracking-[-0.04em] text-slate-950">
                  Quick Enquiry
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  We’ll reply within 24 hours.
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Send size={20} />
              </div>
            </div>

            <form className="grid gap-4">
              <div className="relative">
                <User
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Your Name *"
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-11 text-sm outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:shadow-[0_0_0_4px_rgba(59,130,246,0.10)]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative">
                  <Phone
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    placeholder="Phone"
                    className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-11 text-sm outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:shadow-[0_0_0_4px_rgba(59,130,246,0.10)]"
                  />
                </div>

                <div className="relative">
                  <BriefcaseBusiness
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    placeholder="Service"
                    className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-11 text-sm outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:shadow-[0_0_0_4px_rgba(59,130,246,0.10)]"
                  />
                </div>
              </div>

              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  placeholder="Email *"
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-11 text-sm outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:shadow-[0_0_0_4px_rgba(59,130,246,0.10)]"
                />
              </div>

              <textarea
                rows="4"
                placeholder="Tell us about your project..."
                className="resize-none rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:shadow-[0_0_0_4px_rgba(59,130,246,0.10)]"
              />

              <button
                type="submit"
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#2563eb,#1e40af)] px-6 py-4 text-sm font-bold text-white shadow-[0_14px_35px_rgba(37,99,235,0.28)] transition-all duration-300 hover:-translate-y-1 hover:gap-4 hover:shadow-[0_22px_55px_rgba(37,99,235,0.35)]"
              >
                Send Message
                <ArrowUpRight size={17} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
