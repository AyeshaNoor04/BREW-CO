
const Specials = () => {
  return (
    <section
      id="specials"
      className="bg-[#F5F0E8] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* TOP HEADING */}
        <div className="mb-14 text-center">
          <p className="mb-5 text-xs uppercase tracking-[4px] text-[#A7774C]">
            SOMETHING EXTRA SPECIAL
          </p>

          <h2 className="font-serif text-5xl text-[#211914] sm:text-6xl lg:text-7xl">
            Made for the
            <span className="italic text-[#A7774C]"> moment.</span>
          </h2>
        </div>

        {/* FEATURED SPECIAL */}
        <div className="grid overflow-hidden bg-[#E9DFD2] lg:grid-cols-2">

          {/* IMAGE */}
          <div className="relative min-h-[350px] sm:min-h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1400&q=90"
              alt="Iced specialty coffee"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute left-6 top-6 bg-[#D5A46B] px-5 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#211914]">
                THIS MONTH'S PICK
              </p>
            </div>
          </div>

          {/* CONTENT */}
          <div className="flex flex-col justify-center px-8 py-14 sm:px-14 lg:px-16">

            <p className="mb-6 text-xs uppercase tracking-[3px] text-[#A7774C]">
              THE BARISTA'S SPECIAL
            </p>

            <h3 className="font-serif text-5xl leading-tight text-[#211914] sm:text-6xl">
              Brown Sugar
              <br />
              <span className="italic text-[#A7774C]">Shaken Latte.</span>
            </h3>

            <p className="mt-8 max-w-md text-sm leading-8 text-[#75675C]">
              A little sweetness, a little espresso, and a whole lot
              of comfort. Our signature shaken latte brings together
              bold coffee and smooth brown sugar for your new
              favourite afternoon ritual.
            </p>

            {/* PRICE */}
            <div className="mt-10 flex items-center gap-6 border-t border-[#CDBBA8] pt-8">

              <div>
                <p className="text-[10px] uppercase tracking-[2px] text-[#A7774C]">
                  YOUR NEW FAVOURITE
                </p>

                <h4 className="mt-2 font-serif text-3xl text-[#211914]">
                  Rs. 850
                </h4>
              </div>

              <div className="h-12 w-px bg-[#CDBBA8]"></div>

              <p className="max-w-[130px] text-xs leading-6 text-[#75675C]">
                Made fresh, served with love.
              </p>

            </div>

            {/* CTA */}
            <a
              href="#reservation"
              className="mt-10 inline-flex w-fit items-center gap-8 bg-[#211914] px-8 py-5 text-xs uppercase tracking-[2px] text-[#F5F0E8] transition duration-300 hover:bg-[#A7774C]"
            >
              Come try it
              <span className="text-lg">↗</span>
            </a>

          </div>
        </div>

        {/* BOTTOM TEXT */}
        <p className="mt-8 text-center font-serif text-lg italic text-[#A7774C]">
          A little something worth slowing down for.
        </p>

      </div>
    </section>
  )
}

export default Specials
