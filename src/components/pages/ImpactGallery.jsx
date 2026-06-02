const gallery = [
  {
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    title: "Career Guidance Workshops",
  },
  {
    image: "https://images.pexels.com/photos/8471835/pexels-photo-8471835.jpeg",
    title: "Student Development Sessions",
  },
  {
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    title: "Interactive Learning Programs",
  },
  {
    image: "https://images.pexels.com/photos/5212700/pexels-photo-5212700.jpeg",
    title: "Behavioural & Academic Counselling",
  },
];

export default function ImpactGallery() {
  return (
    <section className="w-full bg-[#F3EFE8] py-24">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Heading */}
        <div className="max-w-[760px]">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#B58B4C]">
            Field Impact
          </p>

          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#173D3F] md:text-5xl">
            Transforming Communities Through Real Educational Interventions
          </h2>
        </div>

        {/* Gallery */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {/* Large Image */}
          <div className="group relative overflow-hidden rounded-[32px]">
            <img
              src={gallery[0].image}
              alt={gallery[0].title}
              className="h-[620px] w-full object-cover transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-8">
              <h3 className="text-3xl font-semibold text-white">
                {gallery[0].title}
              </h3>
            </div>
          </div>

          {/* Small Grid */}
          <div className="grid gap-6">
            {gallery.slice(1).map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-[28px]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-[190px] w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5">
                  <h3 className="text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
