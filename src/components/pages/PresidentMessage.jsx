export default function PresidentMessage() {
  return (
    <section className="w-full bg-[#F8F6F2] py-24">
      <div className="mx-auto grid max-w-[1280px] items-center gap-16 px-6 md:grid-cols-2 md:px-10">
        {/* Left Image */}
        <div className="relative">
          <div className="absolute -left-6 -top-6 h-full w-full rounded-[32px] bg-[#E7E1D7]" />

          <div className="relative overflow-hidden rounded-[32px]">
            <img
              src="https://images.openai.com/static-rsc-4/jfPSktZP1lr460XeP1qslwFSzTfdVkwECdEq7IWYfaUeDgPJeaCw7A14M5SUO3EKbzWQZNmFeUNBdwjRF31PMKd_vTaUeKYQ_NLSbAah3PBi-m8lP7YZC_5WHaOZRSx1mpbFj3mNVCbio3bxlrBZBaQd3SWRjsCrINn41i9b6uU?purpose=inline"
              alt="President of Smart Foundation"
              className="h-[620px] w-full object-cover"
            />
          </div>
        </div>

        {/* Right Content */}
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#B58B4C]">
            President’s Message
          </p>

          <h2 className="max-w-[620px] text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#173D3F] md:text-5xl">
            Education Must Awaken Human Potential, Not Merely Transfer Knowledge
          </h2>

          <div className="mt-8 space-y-6 text-[17px] leading-[2] text-[#4A4A4A]">
            <p>
              Smart Foundation stands as a distinguished vanguard in the
              non-profit ecosystem, unwavering in its commitment to the
              upliftment of communities through education, skill cultivation and
              social emancipation.
            </p>

            <p>
              Through psychometric inquiry, behavioural understanding and
              student-centric interventions, we strive to nurture self-aware,
              emotionally resilient and future-ready individuals aligned with
              the vision of NEP 2020.
            </p>

            <p>
              Our mission is not merely to educate, but to awaken confidence,
              cultivate purpose and create equitable pathways for generations to
              come.
            </p>
          </div>

          {/* Signature */}
          <div className="mt-10 border-t border-[#173D3F]/10 pt-6">
            <h4 className="text-xl font-semibold text-[#173D3F]">
              President Name
            </h4>

            <p className="mt-1 text-[#B58B4C]">President, Smart Foundation</p>
          </div>
        </div>
      </div>
    </section>
  );
}
