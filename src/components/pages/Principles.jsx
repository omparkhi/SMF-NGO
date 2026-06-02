const principles = [
  {
    title: "We Serve",
    description:
      "We perceive education not as a perfunctory process but as the catalytic crucible of transformation.",
  },
  {
    title: "We Care",
    description:
      "We cultivate sustainable community resilience through empathy, collaboration and long-term impact.",
  },
  {
    title: "We Reform",
    description:
      "We immerse ourselves in the lived realities of communities to co-create meaningful solutions.",
  },
  {
    title: "We Educate",
    description:
      "We aspire to ignite intellectual curiosity and cultivate lifelong learners equipped for the future.",
  },
];

export default function Principles() {
  return (
    <section className="w-full bg-[#F8F6F2] py-12">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Section Heading */}
        <div className="max-w-[760px]">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#B58B4C]">
            Our Guiding Philosophy
          </p>

          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#173D3F] md:text-5xl">
            Serving Humanity Through Education, Empathy & Reform
          </h2>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {principles.map((item) => (
            <div
              key={item.title}
              className="group rounded-[28px] border border-[#173D3F]/10 bg-white px-10 py-5 transition duration-300 hover:-translate-y-1 hover:border-[#B58B4C]/30"
            >
              {/* Number */}
              <div className="flex items-center gap-5">
                <div className=" flex h-14 w-14 items-center justify-center rounded-full bg-[#F3EFE8] text-lg font-semibold text-[#B58B4C]">
                  0{principles.indexOf(item) + 1}
                </div>

                <h3 className="text-3xl font-semibold text-[#173D3F]">
                  {item.title}
                </h3>
              </div>

              <p className="mt-5 max-w-[480px] leading-[1.9] text-[#4A4A4A]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
