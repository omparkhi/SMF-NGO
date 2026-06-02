const stats = [
  { value: "21+", label: "Years of Foundation" },
  { value: "30K+", label: "Students Impacted" },
  { value: "100+", label: "Partner Institutes" },
  { value: "NEP 2020", label: "Aligned Educational Vision" },
];

export default function ImpactStats() {
  return (
    <section className="w-full bg-[#173D3F] py-5">
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-y-10 px-6 md:grid-cols-4 md:px-10">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`flex flex-col items-center justify-center text-center ${
              index !== stats.length - 1
                ? "md:border-r md:border-[#B58B4C]/20"
                : ""
            }`}
          >
            <h3 className="font-semibold leading-none text-[#B58B4C] text-[50px]">
              {stat.value}
            </h3>

            <p className="mt-4 max-w-[180px] text-[12px] font-medium uppercase tracking-[0.12em] text-[#F8F6F2]/70 sm:text-sm md:text-[14px]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
