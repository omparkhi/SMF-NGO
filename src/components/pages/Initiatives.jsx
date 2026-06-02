const initiatives = [
  {
    title: "Psychometric Profiling & Career Mapping",
    description:
      "Scientific assessments including MBTI, DMIT, Graphology and behavioural analysis to identify strengths, personality traits and career pathways.",
  },
  {
    title: "Personality Development",
    description:
      "Workshops focused on communication, confidence, emotional intelligence, leadership and self-discipline.",
  },
  {
    title: "Behavioral & Academic Counseling",
    description:
      "Support systems addressing academic stress, anxiety, peer pressure and emotional wellbeing.",
  },
  {
    title: "NEP 2020 Skill Training",
    description:
      "Future-ready learning programs including digital literacy, coding, entrepreneurship and life skills.",
  },
  {
    title: "Career Melas & Career Hubs",
    description:
      "Career awareness initiatives connecting students with opportunities, mentors and industry guidance.",
  },
  {
    title: "Government School Initiatives",
    description:
      "Educational empowerment projects across PM SHRI schools, KGBV institutions and underserved communities.",
  },
];

export default function Initiatives() {
  return (
    <section className="w-full bg-[#F3EFE8] py-24">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Heading */}
        <div className="max-w-[760px]">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#B58B4C]">
            Our Initiatives
          </p>

          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#173D3F] md:text-5xl">
            Transformative Educational & Development Programs
          </h2>

          <p className="mt-6 max-w-[620px] text-lg leading-relaxed text-[#4A4A4A]">
            Our initiatives are designed to nurture self-awareness, emotional
            wellbeing, employability and holistic student development aligned
            with the vision of NEP 2020.
          </p>
        </div>

        {/* Featured Card */}
        <div className="mt-16 overflow-hidden rounded-[32px] bg-[#173D3F]">
          <div className="grid items-center md:grid-cols-2">
            {/* Left */}
            <div className="p-10 md:p-14">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#B58B4C]">
                Featured Initiative
              </p>

              <h3 className="mt-4 text-4xl font-semibold leading-tight text-[#F8F6F2]">
                Psychometric Profiling & Career Mapping
              </h3>

              <p className="mt-6 max-w-[520px] leading-[1.9] text-[#F8F6F2]/75">
                Through scientifically-backed assessments such as MBTI, DMIT,
                Graphology and behavioural analysis, we help students discover
                their strengths, learning styles and future career pathways.
              </p>
            </div>

            {/* Right */}
            <div className="h-full">
              <img
                src="https://images.openai.com/static-rsc-4/cYgneeh57kg9DuxCVS0R7cOwBrVD-dUkPacYlbzACRDARODM5nbbkbsf5PQfKyHhWuLDl_8XcfaBVnEMGpxWLf4wVEc8ha9oe4e1JDZ0psl5W9VIXkPfh7mqQyjZi8fEXtDfMiKWRF25jJ4gxYZRP_3ZnyoQ_IRmNH8dhPaYdvc?purpose=inline"
                alt="Career counselling session"
                className="h-full min-h-[420px] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Grid Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {initiatives.slice(1).map((item) => (
            <div
              key={item.title}
              className="rounded-[28px] border border-[#173D3F]/10 bg-[#F8F6F2] p-8 transition duration-300 hover:-translate-y-1"
            >
              <h3 className="text-2xl font-semibold leading-snug text-[#173D3F]">
                {item.title}
              </h3>

              <p className="mt-4 leading-[1.9] text-[#4A4A4A]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
