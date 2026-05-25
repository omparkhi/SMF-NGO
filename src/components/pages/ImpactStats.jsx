const stats = [
  { value: "200+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "6+", label: "Years of Excellence" },
  { value: "50+", label: "Clients Globally" },
];

export default function ImpactStats() {
  return (
    <section className="w-full bg-[#10275A] py-10 md:py-11">
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-y-10 px-6 md:grid-cols-4 md:px-10">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`flex flex-col items-center justify-center text-center ${
              index !== stats.length - 1 ? "md:border-r md:border-white/10" : ""
            }`}
          >
            <h3 className="text-[52px] font-semibold leading-none  text-[#8DB6FF] sm:text-[64px] md:text-[70px]  ">
              {stat.value}
            </h3>

            <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/55 sm:text-sm md:text-[15px]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
