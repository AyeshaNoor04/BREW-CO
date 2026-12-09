
const About = () => {
  return (
    <section
      id="about"
      className="bg-[#F5F0E8] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >

      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* LEFT IMAGE SECTION */}
        <div className="relative">

          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=90"
            alt="Freshly prepared coffee"
            className="h-[400px] w-full object-cover sm:h-[550px]"
          />

          {/* DECORATIVE TEXT */}
          <div className="absolute -bottom-8 -right-3 bg-[#D5A46B] px-7 py-6 sm:-right-8">
            <p className="font-serif text-2xl italic text-[#211914]">
              Made with
              <br />
              intention.
            </p>
          </div>

        </div>

        {/* RIGHT CONTENT SECTION */}
        <div className="lg:pl-8">

          <p className="mb-6 text-xs uppercase tracking-[4px] text-[#A7774C]">
            OUR LITTLE STORY
          </p>

          <h2 className="font-serif text-5xl leading-[1.1] tracking-tight text-[#211914] sm:text-6xl lg:text-7xl">

            Not just coffee.

            <br />

            <span className="italic text-[#A7774C]">
              A feeling.
            </span>

          </h2>

          <p className="mt-8 text-sm leading-8 text-[#75675C]">
            We started Brew & Co. with one simple thought:
            the best moments don't need to be complicated.
            Just good coffee, honest ingredients, and people
            who make an ordinary day feel a little more special.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#75675C]">
            Every cup is made with care, from the farms we
            source from to the final pour at your table.
            Come as you are. Stay a little longer.
          </p>

          {/* BOTTOM DETAILS */}
          <div className="mt-10 flex flex-wrap items-center gap-10 border-t border-[#D8C7B4] pt-8">

            <div>
              <h3 className="font-serif text-3xl text-[#211914]">
                2018
              </h3>
              <p className="mt-2 text-[10px] uppercase tracking-[2px] text-[#A7774C]">
                Since day one
              </p>
            </div>

            <div>
              <h3 className="font-serif text-3xl text-[#211914]">
                100%
              </h3>
              <p className="mt-2 text-[10px] uppercase tracking-[2px] text-[#A7774C]">
                Made with love
              </p>
            </div>

          </div>

          {/* BUTTON */}
          <a
            href="#menu"
            className="mt-10 inline-flex items-center gap-6 border-b border-[#A7774C] pb-3 text-xs uppercase tracking-[2px] text-[#493326] transition hover:gap-9"
          >
            Discover our menu
            <span className="text-lg">↗</span>
          </a>

        </div>

      </div>

    </section>
  )
}

export default About
