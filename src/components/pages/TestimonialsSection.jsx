import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Amit Sharma",
    role: "Real Estate Owner",
    text: "The website looks clean, premium, and clients can easily explore our property listings.",
  },
  {
    name: "Priya Verma",
    role: "Clinic Owner",
    text: "Patients can now find our clinic services and contact details easily from mobile.",
  },
  {
    name: "Rahul Singh",
    role: "E-Commerce Founder",
    text: "Our online store is smooth, fast, and easy to manage from the admin panel.",
  },
  {
    name: "Neha Gupta",
    role: "NGO Founder",
    text: "They built a trustable website for awareness, donations, and social work updates.",
  },
  {
    name: "Vikram Patel",
    role: "School Director",
    text: "The school system helped us manage attendance, fees, and student records better.",
  },
  {
    name: "Sana Khan",
    role: "Restaurant Owner",
    text: "Our website now looks modern and customers can check menu and location quickly.",
  },
];

function TestimonialCard({ item }) {
  return (
    <div className="w-[360px] shrink-0 rounded-[20px] border border-slate-200 bg-white/90 p-5 transition-all duration-300 hover:-translate-y-1">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-1 text-blue-500">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={13} fill="currentColor" />
          ))}
        </div>

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <Quote size={16} />
        </div>
      </div>

      <p className="min-h-[54px] text-[13.5px] leading-relaxed text-slate-600">
        “{item.text}”
      </p>

      <div className="mt-4 border-t border-slate-100 pt-4">
        <h3 className="text-sm font-bold text-slate-950">{item.name}</h3>
        <p className="mt-0.5 text-xs font-medium text-slate-500">{item.role}</p>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const rowOne = [...testimonials, ...testimonials];
  const rowTwo = [
    ...testimonials.slice().reverse(),
    ...testimonials.slice().reverse(),
  ];

  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="pointer-events-none absolute -left-40 top-20 h-[380px] w-[380px] rounded-full bg-blue-200/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-[380px] w-[380px] rounded-full bg-cyan-200/40 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6">
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
            Testimonials
          </p>

          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.05] tracking-[-0.05em] text-slate-950">
            What Our Clients Say
          </h2>

          <p className="mx-auto mt-2 max-w-[560px] text-[17px] leading-relaxed text-slate-500">
            Real feedback from businesses we helped grow online.
          </p>
        </div>
      </div>

      <div className="relative space-y-5">
        <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-32 bg-gradient-to-r from-white via-white/90 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-32 bg-gradient-to-l from-white via-white/90 to-transparent" />

        <div className="group flex overflow-hidden">
          <div className="flex min-w-max animate-[testimonialScrollRight_32s_linear_infinite] gap-5 px-5 group-hover:[animation-play-state:paused]">
            {rowOne.map((item, index) => (
              <TestimonialCard key={`top-${item.name}-${index}`} item={item} />
            ))}
          </div>
        </div>

        <div className="group flex overflow-hidden">
          <div className="flex min-w-max animate-[testimonialScrollLeft_32s_linear_infinite] gap-5 px-5 group-hover:[animation-play-state:paused]">
            {rowTwo.map((item, index) => (
              <TestimonialCard
                key={`bottom-${item.name}-${index}`}
                item={item}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes testimonialScrollRight {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        @keyframes testimonialScrollLeft {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
