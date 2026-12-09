
const Events = () => {
  return (
    <section
      id="events"
      className="bg-[#211914] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">

          <div>
            <p className="mb-5 text-xs uppercase tracking-[4px] text-[#D5A46B]">
              MORE THAN JUST COFFEE
            </p>

            <h2 className="font-serif text-5xl leading-tight text-[#F5F0E8] sm:text-6xl lg:text-7xl">
              Good things
              <br />
              <span className="italic text-[#D5A46B]">happen here.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-8 text-white/60">
            From learning the art of coffee to spending an evening
            with good music, there's always something happening
            at Brew & Co.
          </p>

        </div>

        {/* EVENTS LIST */}
        <div className="border-t border-white/20">

          {/* EVENT 1 */}
          <div className="group grid gap-8 border-b border-white/20 py-10 transition duration-300 hover:bg-white/[0.03] md:grid-cols-[140px_1fr_220px] md:items-center">

            <div>
              <p className="font-serif text-5xl text-[#D5A46B]">14</p>
              <p className="mt-2 text-xs uppercase tracking-[3px] text-white/50">
                December
              </p>
            </div>

            <div>
              <p className="mb-3 text-[10px] uppercase tracking-[3px] text-[#D5A46B]">
                COFFEE WORKSHOP
              </p>

              <h3 className="font-serif text-3xl text-[#F5F0E8] transition group-hover:text-[#D5A46B] sm:text-4xl">
                The Art of Brewing
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-7 text-white/50">
                Discover the secrets behind a perfect cup with
                our expert baristas.
              </p>
            </div>

            <div className="flex items-center justify-between md:justify-end">
              <p className="text-xs uppercase tracking-widest text-white/60">
                04:00 PM
              </p>

              <a
                href="#reservation"
                className="ml-6 text-2xl text-[#D5A46B] transition duration-300 group-hover:translate-x-2"
                aria-label="Reserve for The Art of Brewing"
              >
                ↗
              </a>
            </div>

          </div>

          {/* EVENT 2 */}
          <div className="group grid gap-8 border-b border-white/20 py-10 transition duration-300 hover:bg-white/[0.03] md:grid-cols-[140px_1fr_220px] md:items-center">

            <div>
              <p className="font-serif text-5xl text-[#D5A46B]">18</p>
              <p className="mt-2 text-xs uppercase tracking-[3px] text-white/50">
                December
              </p>
            </div>

            <div>
              <p className="mb-3 text-[10px] uppercase tracking-[3px] text-[#D5A46B]">
                LIVE MUSIC
              </p>

              <h3 className="font-serif text-3xl text-[#F5F0E8] transition group-hover:text-[#D5A46B] sm:text-4xl">
                Coffee & Acoustic
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-7 text-white/50">
                An intimate evening of acoustic music,
                warm conversations and your favourite drinks.
              </p>
            </div>

            <div className="flex items-center justify-between md:justify-end">
              <p className="text-xs uppercase tracking-widest text-white/60">
                07:00 PM
              </p>

              <a
                href="#reservation"
                className="ml-6 text-2xl text-[#D5A46B] transition duration-300 group-hover:translate-x-2"
                aria-label="Reserve for Coffee and Acoustic"
              >
                ↗
              </a>
            </div>

          </div>

          {/* EVENT 3 */}
          <div className="group grid gap-8 border-b border-white/20 py-10 transition duration-300 hover:bg-white/[0.03] md:grid-cols-[140px_1fr_220px] md:items-center">

            <div>
              <p className="font-serif text-5xl text-[#D5A46B]">22</p>
              <p className="mt-2 text-xs uppercase tracking-[3px] text-white/50">
                December
              </p>
            </div>

            <div>
              <p className="mb-3 text-[10px] uppercase tracking-[3px] text-[#D5A46B]">
                COMMUNITY GATHERING
              </p>

              <h3 className="font-serif text-3xl text-[#F5F0E8] transition group-hover:text-[#D5A46B] sm:text-4xl">
                Sunday Slowdown
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-7 text-white/50">
                Bring your friends, enjoy a relaxed afternoon
                and connect with the Brew & Co. community.
              </p>
            </div>

            <div className="flex items-center justify-between md:justify-end">
              <p className="text-xs uppercase tracking-widest text-white/60">
                03:00 PM
              </p>

              <a
                href="#reservation"
                className="ml-6 text-2xl text-[#D5A46B] transition duration-300 group-hover:translate-x-2"
                aria-label="Reserve for Sunday Slowdown"
              >
                ↗
              </a>
            </div>

          </div>

        </div>

        {/* BOTTOM CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">

          <p className="font-serif text-xl italic text-white/60">
            Good company makes everything better.
          </p>

          <a
            href="#reservation"
            className="bg-[#D5A46B] px-8 py-4 text-xs font-semibold uppercase tracking-[2px] text-[#211914] transition duration-300 hover:bg-white"
          >
            Join the next event ↗
          </a>

        </div>

      </div>
    </section>
  )
}

export default Events
