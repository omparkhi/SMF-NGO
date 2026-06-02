const milestones = [
  {
    year: "2003",
    title: "Foundation Journey Began",
    text: "Smart Foundation began with a mission to serve communities through education, care and reform.",
  },
  {
    year: "2010",
    title: "Student Guidance Expansion",
    text: "Career guidance, counselling and personality development programs started reaching more institutions.",
  },
  {
    year: "2016",
    title: "Psychometric-Based Interventions",
    text: "Scientific tools such as MBTI, DMIT, Graphology and behavioural profiling became part of student development.",
  },
  {
    year: "2020",
    title: "NEP-Aligned Programs",
    text: "Skill training, life skills, digital literacy and holistic education programs aligned with NEP 2020.",
  },
  {
    year: "Today",
    title: "30,000+ Students Impacted",
    text: "With 100+ partner institutes, Smart Foundation continues to work toward self-aware and future-ready learners.",
  },
];

export default function JourneyTimeline() {
  return (
    <section className="w-full bg-[#F8F6F2] py-24">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="max-w-[760px]">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#B58B4C]">
            Our Journey
          </p>

          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#173D3F] md:text-5xl">
            21 Years of Educational Transformation
          </h2>
        </div>

        <div className="mt-16 border-l border-[#B58B4C]/30">
          {milestones.map((item) => (
            <div key={item.year} className="relative pb-12 pl-8 last:pb-0">
              <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-[#B58B4C]" />

              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B58B4C]">
                {item.year}
              </p>

              <h3 className="mt-3 text-2xl font-semibold text-[#173D3F]">
                {item.title}
              </h3>

              <p className="mt-3 max-w-[720px] leading-[1.8] text-[#4A4A4A]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
