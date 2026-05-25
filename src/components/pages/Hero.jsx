import BusinessGrowthOrbit from "../common/BusinessGrowthOrbit";
import CurvedLoop from "../common/CurvedLoop";
import Grainient from "../common/Grainient";
import TextType from "../common/TextType";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-white min-h-screen">
      {/* Hero Container */}
      <div className="relative h-[750px] w-full">
        {/* Gradient Background */}
        <div className="absolute inset-0 z-0">
          {/* <Grainient
            color1="#006aff"
            color2="#ffffff"
            color3="#006aff"
            timeSpeed={0.5}
            colorBalance={0}
            warpStrength={1}
            warpFrequency={5}
            warpSpeed={2}
            warpAmplitude={50}
            blendAngle={0}
            blendSoftness={0.05}
            rotationAmount={500}
            noiseScale={2}
            grainAmount={0.1}
            grainScale={2}
            grainAnimated={false}
            contrast={1.5}
            gamma={1}
            saturation={1}
            centerX={0}
            centerY={0}
            zoom={0.9}
          /> */}
          <Grainient
            color1="#ffffff"
            color2="#589eff"
            color3="#ffffff"
            timeSpeed={1}
            colorBalance={0}
            warpStrength={1}
            warpFrequency={5}
            warpSpeed={2}
            warpAmplitude={50}
            blendAngle={0}
            blendSoftness={0.05}
            rotationAmount={500}
            noiseScale={2}
            grainAmount={0.1}
            grainScale={2}
            grainAnimated={false}
            contrast={1.5}
            gamma={1}
            saturation={1}
            centerX={0}
            centerY={0}
            zoom={0.9}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col items-center justify-center gap-14 px-6 md:flex-row md:justify-between">
          {/* Left Side */}
          <div className="max-w-[700px]">
            <TextType
              text={["We Build Powerful Websites & Software Solutions"]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor
              cursorCharacter="|"
              deletingSpeed={50}
              className="text-4xl font-bold leading-tight tracking-[-0.05em] text-[#0f2a6e] sm:text-5xl"
            />

            {/* <h3 className="mt-6 max-w-[580px] text-xl font-bold leading-relaxed text-slate-900">
              
            </h3> */}

            <p className="mt-6 max-w-[580px] text-lg leading-relaxed text-slate-900">
              From stunning websites to enterprise-grade ERP systems — we
              deliver end-to-end digital solutions that scale your business.
            </p>
          </div>

          <BusinessGrowthOrbit />
        </div>
        <div className="absolute bottom-13 left-0 w-full z-20">
          <CurvedLoop
            marqueeText=" We are the most affordable website development agency in Jharkhand  ✦  "
            speed={2}
            curveAmount={200}
            direction="right"
            interactive
            className="custom-text-style"
          />
        </div>
      </div>
    </section>
  );
}
