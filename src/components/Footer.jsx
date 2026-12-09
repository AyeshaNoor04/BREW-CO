
const Footer = () => {
  return (
    <footer className="bg-[#211914] px-6 pb-8 pt-20 md:px-12 lg:px-20">

      <div className="mx-auto max-w-7xl">

        {/* TOP FOOTER */}
        <div className="grid gap-12 border-b border-white/20 pb-16 sm:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div className="lg:col-span-2">

            <a
              href="#home"
              className="font-serif text-4xl font-bold tracking-tight text-[#F5F0E8]"
            >
              brew<span className="text-[#D5A46B]">.</span>co
            </a>

            <p className="mt-6 max-w-sm text-sm leading-8 text-white/50">
              Thoughtfully sourced coffee, beautifully crafted moments
              and a space that feels like yours. Come for the coffee,
              stay for the feeling.
            </p>

            <p className="mt-8 font-serif text-xl italic text-[#D5A46B]">
              Good coffee. Better moments.
            </p>

          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-7 text-xs uppercase tracking-[3px] text-[#D5A46B]">
              Explore
            </h3>

            <div className="flex flex-col items-start gap-5">

              <a href="#home" className="text-sm text-white/60 transition hover:text-[#D5A46B]">
                Home
              </a>

              <a href="#about" className="text-sm text-white/60 transition hover:text-[#D5A46B]">
                Our Story
              </a>

              <a href="#menu" className="text-sm text-white/60 transition hover:text-[#D5A46B]">
                Menu
              </a>

              <a href="#gallery" className="text-sm text-white/60 transition hover:text-[#D5A46B]">
                Gallery
              </a>

              <a href="#events" className="text-sm text-white/60 transition hover:text-[#D5A46B]">
                Events
              </a>

            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="mb-7 text-xs uppercase tracking-[3px] text-[#D5A46B]">
              Say Hello
            </h3>

            <div className="flex flex-col items-start gap-5">

              <a
                href="mailto:hello@brewandco.com"
                className="text-sm text-white/60 transition hover:text-[#D5A46B]"
              >
                hello@brewandco.com
              </a>

              <a
                href="tel:+922135551234"
                className="text-sm text-white/60 transition hover:text-[#D5A46B]"
              >
                +92 21 3555 1234
              </a>

              <p className="text-sm leading-7 text-white/60">
                Clifton,
                <br />
                Karachi, Pakistan.
              </p>

            </div>
          </div>

        </div>

        {/* MIDDLE SECTION */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/20 py-8 md:flex-row md:items-center">

          <div>
            <p className="text-xs uppercase tracking-[3px] text-white/50">
              FOLLOW OUR JOURNEY
            </p>

            <div className="mt-5 flex flex-wrap gap-6">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-[#F5F0E8] transition hover:text-[#D5A46B]"
              >
                Instagram ↗
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-[#F5F0E8] transition hover:text-[#D5A46B]"
              >
                Facebook ↗
              </a>

              <a
                href="https://www.pinterest.com/"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-[#F5F0E8] transition hover:text-[#D5A46B]"
              >
                Pinterest ↗
              </a>

            </div>
          </div>

          <a
            href="#reservation"
            className="w-fit border border-[#D5A46B] px-7 py-4 text-xs uppercase tracking-[2px] text-[#D5A46B] transition duration-300 hover:bg-[#D5A46B] hover:text-[#211914]"
          >
            Book a Table ↗
          </a>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="flex flex-col justify-between gap-5 pt-8 text-[10px] uppercase tracking-[2px] text-white/40 sm:flex-row sm:items-center">

          <p>
            © 2026 BREW & CO. ALL RIGHTS RESERVED.
          </p>

          <a
            href="#home"
            className="transition hover:text-[#D5A46B]"
          >
            Back to Top ↑
          </a>

          <p>
            MADE WITH LOVE & COFFEE.
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer
