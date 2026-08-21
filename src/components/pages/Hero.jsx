import CurvedLoop from "../common/CurvedLoop";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-orange-500 min-h-screen">
      <div className="h-[750px] w-full">
        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col items-center justify-center gap-14 px-6 md:flex-row md:justify-between">
          {/* Left Side */}
          <div className="max-w-[700px]">
            <h1 className="text-4xl font-bold leading-tight tracking-[-0.05em] text-[#173D3F] sm:text-5xl">
              Decoding Human Potential Through Education, Psychology & Social
              Reform
            </h1>

            <p className="mt-6 max-w-[580px] text-lg leading-relaxed text-[#B58B4C]">
              For over 21 years, Smart Foundation has empowered 30,000+ students
              through psychometric guidance, life-skills education and community
              transformation initiatives aligned with NEP 2020.
            </p>

            <div className="flex items-center text-white gap-2 mt-5 cursor-pointer">
              <button className="px-5 py-3 bg-[#b58b4c] rounded-xl font-medium">
                Explore Our Impact
              </button>
              <button className="px-5 py-3 bg-[#b58b4c] rounded-xl font-medium">
                Our Initiatives
              </button>
            </div>
          </div>

          {/* Right NGO Image Card */}
          <div className="relative w-full max-w-[520px]">
            <div className="absolute -left-5 -top-5 h-full w-full rounded-[32px] bg-[#E7E1D7]" />

            <div className="relative overflow-hidden rounded-[32px] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.12)]">
              <img
                src="https://images.pexels.com/photos/5212700/pexels-photo-5212700.jpeg"
                alt="Smart Foundation student guidance session"
                className="h-[500px] w-full object-cover"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#173D3F]/90 to-transparent p-6">
                <p className="max-w-[380px] text-lg font-medium leading-relaxed text-white">
                  Empowering young minds through counselling, career guidance,
                  skill development and self-awareness.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Meaningful Scroll Strip */}
        {/* <div className="absolute bottom-13 left-0 w-full z-20">
          <CurvedLoop
            marqueeText=" Psychometric Profiling ✦ Career Mapping ✦ Mental Well-being ✦ Life Skills ✦ NEP 2020 Aligned Education ✦ 30,000+ Students Impacted ✦ 100+ Partner Institutes ✦ "
            speed={2}
            curveAmount={200}
            direction="right"
            interactive
            className="custom-text-style"
          />
        </div> */}
      </div>
    </section>
  );
}
