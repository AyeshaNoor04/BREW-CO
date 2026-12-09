
const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#211914]"
    >

      {/* BACKGROUND IMAGE */}
      <img
        src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=2200&q=90"
        alt="Beautiful coffee shop interior"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/55"></div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 md:px-12 lg:px-20">

        {/* SMALL HEADING */}
        <div className="mb-8 flex items-center gap-4">
          <div className="h-px w-12 bg-[#D5A46B]"></div>

          <p className="text-xs uppercase tracking-[4px] text-[#D5A46B]">
            Coffee, Community & Slow Mornings
          </p>
        </div>

        {/* MAIN HEADING */}
        <h1 className="max-w-5xl font-serif text-6xl leading-[1.05] tracking-tight text-white sm:text-7xl md:text-8xl lg:text-[110px]">

          A little pause.

          <br />

          <span className="italic text-[#D5A46B]">
            A lot of
          </span>{" "}

          flavour.

        </h1>

        {/* DESCRIPTION */}
        <div className="mt-10 flex max-w-2xl flex-col gap-8 sm:flex-row sm:items-center">

          <p className="max-w-sm text-sm leading-8 text-white/75 md:text-base">
            Thoughtfully sourced beans, beautifully crafted coffee,
            and a space that feels like yours.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4">

            <a
              href="#menu"
              className="bg-[#D5A46B] px-7 py-4 text-xs font-semibold uppercase tracking-[2px] text-[#211914] transition duration-300 hover:bg-white"
            >
              Explore Menu ↗
            </a>

            <a
              href="#about"
              className="border border-white/50 px-7 py-4 text-xs uppercase tracking-[2px] text-white transition duration-300 hover:bg-white hover:text-[#211914]"
            >
              Discover Us
            </a>

          </div>

        </div>

        {/* BOTTOM INFORMATION */}
        <div className="mt-24 flex flex-col justify-between gap-6 border-t border-white/30 pt-6 text-[10px] uppercase tracking-[3px] text-white/60 sm:flex-row">

          <p>EST. 2018 · KARACHI, PAKISTAN</p>

          <p>GOOD COFFEE. BETTER MOMENTS.</p>

          <a href="#about" className="transition hover:text-[#D5A46B]">
            Scroll to Explore ↓
          </a>

        </div>

      </div>

    </section>
  )
}

export default Hero
