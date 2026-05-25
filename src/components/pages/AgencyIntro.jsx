import Aurora from "../common/Aurora";
import RippleGrid from "../common/RippleGrid";
import TextType from "../common/TextType";

export default function AgencyIntro() {
  return (
    <section className="relative overflow-hidden padding min-h-screen">
      {/* <div className="h-100 pointer-events-none absolute inset-0 z-0">
        <Aurora
          colorStops={["#0062ff", "#002fff", "#0062ff"]}
          amplitude={0.3}
          blend={0.4}
        />
      </div> */}

      <div className="relative z-10">
        {/* <div className="w-full md:max-w-[500px] md:min-h-[120px]">
          <h2 className="font-heading text-6xl text-white absolute font-bold">
            
          </h2>
        </div> */}

        <div className="w-full flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="w-full md:max-w-[720px] md:min-h-[120px]">
            <TextType
              text={["We Build Powerful Websites & Software Solutions"]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor
              cursorCharacter="|"
              deletingSpeed={50}
              className="block text-3xl sm:text-3xl md:text-5xl font-bold tracking-[-0.04em] text-black leading-tight"
            />
          </div>

          <div className="shrink-0 md:pt-2">{/* <BookCallButton /> */}</div>
        </div>
      </div>
    </section>
  );
}
