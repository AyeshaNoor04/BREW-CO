
const Gallery = () => {
  return (
    <section
      id="gallery"
      className="bg-[#F5F0E8] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADING */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="mb-5 text-xs uppercase tracking-[4px] text-[#A7774C]">
              A GLIMPSE INSIDE
            </p>

            <h2 className="font-serif text-5xl text-[#211914] sm:text-6xl lg:text-7xl">
              Moments worth
              <br />
              <span className="italic text-[#A7774C]">savouring.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-8 text-[#75675C]">
            Good coffee, warm corners, beautiful details and
            little moments that make ordinary days special.
          </p>

        </div>

        {/* IMAGE GRID */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {/* IMAGE 1 */}
          <div className="group relative overflow-hidden sm:row-span-2">
            <img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=90"
              alt="Coffee being prepared by a barista"
              className="h-[350px] w-full object-cover transition duration-700 group-hover:scale-110 sm:h-full sm:min-h-[550px]"
            />

            <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/30"></div>

            <p className="absolute bottom-6 left-6 font-serif text-2xl italic text-white">
              The art of coffee.
            </p>
          </div>

          {/* IMAGE 2 */}
          <div className="group relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=90"
              alt="Cozy coffee shop interior"
              className="h-[280px] w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/30"></div>

            <p className="absolute bottom-5 left-5 font-serif text-xl italic text-white">
              Your favourite corner.
            </p>
          </div>

          {/* IMAGE 3 */}
          <div className="group relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=90"
              alt="Fresh coffee and coffee beans"
              className="h-[280px] w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/30"></div>

            <p className="absolute bottom-5 left-5 font-serif text-xl italic text-white">
              Made with care.
            </p>
          </div>

          {/* IMAGE 4 */}
          <div className="group relative overflow-hidden lg:col-span-2">
            <img
              src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1400&q=90"
              alt="Freshly baked pastries"
              className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/30"></div>

            <p className="absolute bottom-6 left-6 font-serif text-2xl italic text-white">
              A little sweetness.
            </p>
          </div>

          {/* IMAGE 5 */}
          <div className="group relative overflow-hidden lg:col-span-2">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=90"
              alt="Warm and welcoming restaurant interior"
              className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/30"></div>

            <p className="absolute bottom-6 left-6 font-serif text-2xl italic text-white">
              Stay a little longer.
            </p>
          </div>

        </div>

        {/* BOTTOM TEXT */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-[#D8C7B4] pt-8 sm:flex-row">
          <p className="font-serif text-xl italic text-[#A7774C]">
            Every picture tells a little story.
          </p>

          <a
            href="#reservation"
            className="border-b border-[#A7774C] pb-2 text-xs uppercase tracking-[2px] text-[#493326] transition hover:text-[#A7774C]"
          >
            Be part of our story ↗
          </a>
        </div>

      </div>
    </section>
  )
}

export default Gallery
