
const Visit = () => {
  return (
    <section
      id="visit"
      className="bg-[#F5F0E8] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADING */}
        <div className="mb-16">
          <p className="mb-5 text-xs uppercase tracking-[4px] text-[#A7774C]">
            COME FIND YOUR CORNER
          </p>

          <h2 className="font-serif text-5xl leading-tight text-[#211914] sm:text-6xl lg:text-7xl">
            Your table
            <br />
            <span className="italic text-[#A7774C]">is waiting.</span>
          </h2>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT IMAGE */}
          <div className="relative min-h-[400px] overflow-hidden sm:min-h-[550px]">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=90"
              alt="Warm and welcoming coffee shop"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/20"></div>

            <div className="absolute bottom-8 left-8">
              <p className="font-serif text-3xl italic text-white sm:text-4xl">
                Come as you are.
              </p>
              <p className="mt-3 text-xs uppercase tracking-[3px] text-white/80">
                Stay a little longer.
              </p>
            </div>
          </div>

          {/* RIGHT DETAILS */}
          <div className="flex flex-col justify-center">

            {/* ADDRESS */}
            <div className="border-b border-[#D8C7B4] pb-8">
              <p className="mb-5 text-xs uppercase tracking-[3px] text-[#A7774C]">
                FIND US HERE
              </p>

              <h3 className="font-serif text-3xl text-[#211914]">
                Brew & Co.
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-8 text-[#75675C]">
                24 Coffee Street, Clifton,
                Karachi, Pakistan.
                <br />
                A little corner made for good coffee and good people.
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Clifton+Karachi+Pakistan"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-4 border-b border-[#A7774C] pb-2 text-xs uppercase tracking-[2px] text-[#493326] transition hover:text-[#A7774C]"
              >
                Get directions
                <span>↗</span>
              </a>
            </div>

            {/* OPENING HOURS */}
            <div className="border-b border-[#D8C7B4] py-8">
              <p className="mb-6 text-xs uppercase tracking-[3px] text-[#A7774C]">
                WHEN WE'RE OPEN
              </p>

              <div className="space-y-4 text-sm">

                <div className="flex justify-between gap-4">
                  <p className="text-[#75675C]">Monday – Friday</p>
                  <p className="text-[#211914]">08 AM – 10 PM</p>
                </div>

                <div className="flex justify-between gap-4">
                  <p className="text-[#75675C]">Saturday</p>
                  <p className="text-[#211914]">09 AM – 11 PM</p>
                </div>

                <div className="flex justify-between gap-4">
                  <p className="text-[#75675C]">Sunday</p>
                  <p className="text-[#211914]">09 AM – 10 PM</p>
                </div>

              </div>
            </div>

            {/* CONTACT */}
            <div className="pt-8">
              <p className="mb-5 text-xs uppercase tracking-[3px] text-[#A7774C]">
                LET'S TALK COFFEE
              </p>

              <a
                href="mailto:hello@brewandco.com"
                className="block font-serif text-2xl text-[#211914] transition hover:text-[#A7774C]"
              >
                hello@brewandco.com
              </a>

              <a
                href="tel:+922135551234"
                className="mt-3 block text-sm text-[#75675C] transition hover:text-[#A7774C]"
              >
                +92 21 3555 1234
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Visit
