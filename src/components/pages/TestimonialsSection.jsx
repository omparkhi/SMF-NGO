import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Student Participant",
    role: "Career Guidance Program",
    text: "The session helped me understand my strengths and gave me clarity about the career path I should explore.",
  },
  {
    name: "School Educator",
    role: "Partner Institute",
    text: "Smart Foundation’s workshops helped our students build confidence, communication skills and self-awareness.",
  },
  {
    name: "Parent Representative",
    role: "Counselling Initiative",
    text: "The counselling support gave students a safe space to discuss academic pressure and emotional challenges.",
  },
  {
    name: "Program Coordinator",
    role: "Skill Development Program",
    text: "Their NEP-aligned approach connects education with life skills, employability and real student growth.",
  },
  {
    name: "Student Volunteer",
    role: "Community Outreach",
    text: "Working with Smart Foundation showed me how education can create deep change in communities.",
  },
  {
    name: "Institution Head",
    role: "Educational Collaboration",
    text: "Their psychometric and career mapping programs brought structure and direction to student development.",
  },
];

function TestimonialCard({ item }) {
  return (
    <div className="w-[360px] shrink-0 rounded-[20px] border border-[#173D3F]/10 bg-[#F8F6F2] p-5 transition-all duration-300 hover:-translate-y-1">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-1 text-[#B58B4C]">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={13} fill="currentColor" />
          ))}
        </div>

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E7E1D7] text-[#173D3F]">
          <Quote size={16} />
        </div>
      </div>

      <p className="min-h-[78px] text-[13.5px] leading-relaxed text-[#4A4A4A]">
        “{item.text}”
      </p>

      <div className="mt-4 border-t border-[#173D3F]/10 pt-4">
        <h3 className="text-sm font-bold text-[#173D3F]">{item.name}</h3>
        <p className="mt-0.5 text-xs font-medium text-[#B58B4C]">{item.role}</p>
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
    <section className="relative overflow-hidden bg-[#F8F6F2] py-24">
      <div className="pointer-events-none absolute -left-40 top-20 h-[380px] w-[380px] rounded-full bg-[#B58B4C]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-[380px] w-[380px] rounded-full bg-[#173D3F]/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6">
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#B58B4C]">
            Voices of Impact
          </p>

          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.05] tracking-[-0.05em] text-[#173D3F]">
            Stories From Students, Educators & Partners
          </h2>

          <p className="mx-auto mt-4 max-w-[620px] text-[17px] leading-relaxed text-[#4A4A4A]">
            Reflections from the people and institutions touched by Smart
            Foundation’s educational and social development initiatives.
          </p>
        </div>
      </div>

      <div className="relative space-y-5">
        <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-32 bg-gradient-to-r from-[#F8F6F2] via-[#F8F6F2]/90 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-32 bg-gradient-to-l from-[#F8F6F2] via-[#F8F6F2]/90 to-transparent" />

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
