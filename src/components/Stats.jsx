
const Stats = () => {
  return (
    <section className="bg-[#211914] px-6 py-20 md:px-12 lg:px-20">

      <div className="mx-auto max-w-7xl">

        {/* SECTION INTRO */}
        <div className="mb-14 text-center">
          <p className="text-xs uppercase tracking-[4px] text-[#D5A46B]">
            A LITTLE LOVE IN EVERY CUP
          </p>

          <h2 className="mt-5 font-serif text-4xl text-[#F5F0E8] sm:text-5xl">
            The numbers behind
            <span className="italic text-[#D5A46B]"> the magic.</span>
          </h2>
        </div>

        {/* STATS GRID */}
        <div className="grid grid-cols-2 border-t border-white/20 md:grid-cols-4">

          {/* STAT 1 */}
          <div className="border-b border-r border-white/20 px-4 py-12 text-center md:border-b-0">
            <h3 className="font-serif text-5xl text-[#D5A46B] sm:text-6xl">
              8+
            </h3>

            <p className="mt-4 text-[10px] uppercase tracking-[2px] text-white/60 sm:text-xs">
              Years of Brewing
            </p>
          </div>

          {/* STAT 2 */}
          <div className="border-b border-white/20 px-4 py-12 text-center md:border-b-0 md:border-r">
            <h3 className="font-serif text-5xl text-[#D5A46B] sm:text-6xl">
              25k+
            </h3>

            <p className="mt-4 text-[10px] uppercase tracking-[2px] text-white/60 sm:text-xs">
              Happy Customers
            </p>
          </div>

          {/* STAT 3 */}
          <div className="border-r border-white/20 px-4 py-12 text-center">
            <h3 className="font-serif text-5xl text-[#D5A46B] sm:text-6xl">
              15+
            </h3>

            <p className="mt-4 text-[10px] uppercase tracking-[2px] text-white/60 sm:text-xs">
              Coffee Blends
            </p>
          </div>

          {/* STAT 4 */}
          <div className="px-4 py-12 text-center">
            <h3 className="font-serif text-5xl text-[#D5A46B] sm:text-6xl">
              100%
            </h3>

            <p className="mt-4 text-[10px] uppercase tracking-[2px] text-white/60 sm:text-xs">
              Made With Care
            </p>
          </div>

        </div>

        {/* BOTTOM MESSAGE */}
        <div className="mt-12 border-t border-white/20 pt-8 text-center">
          <p className="font-serif text-xl italic text-white/70 sm:text-2xl">
            More than a coffee shop. A place to belong.
          </p>
        </div>

      </div>

    </section>
  )
}

export default Stats
