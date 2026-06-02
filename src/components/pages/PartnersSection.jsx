const partners = [
  "Government Schools",
  "PM SHRI Schools",
  "KGBV Institutions",
  "JBAV Schools",
  "Private Institutes",
  "Community Organizations",
  "Regional Volunteers",
  "Educational Bodies",
];

export default function PartnersSection() {
  return (
    <section className="w-full bg-[#F3EFE8] py-24">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#B58B4C]">
              Collaborations
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#173D3F] md:text-5xl">
              Working With 100+ Institutes & Community Partners
            </h2>

            <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-[#4A4A4A]">
              Smart Foundation collaborates with schools, institutions,
              volunteers and public bodies to deliver student-centric, inclusive
              and NEP-aligned development programs.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {partners.map((partner) => (
              <div
                key={partner}
                className="rounded-[22px] border border-[#173D3F]/10 bg-[#F8F6F2] px-5 py-6 text-center text-sm font-semibold text-[#173D3F] transition hover:border-[#B58B4C]/40"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
