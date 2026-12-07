
// import React from 'react'

const Hero = () => {
  return (
    <section className="bg-[#F5EFE6] px-6 md:px-12 py-16 md:py-24">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div className="space-y-7">

          <p className="uppercase tracking-[0.3em] text-sm text-[#A47755] font-medium">
            Freshly Roasted • Always Loved
          </p>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#70452E] leading-tight">
            A Better Day
            <br />
            Starts With
            <br />
            <span className="italic text-[#A47755]">
              Better Coffee.
            </span>
          </h1>

          <p className="text-[#806B59] text-base md:text-lg leading-relaxed max-w-md">
            Discover the art of exceptional coffee.
            Carefully sourced beans, freshly roasted
            and crafted to make every moment special.
          </p>

          <div className="flex flex-wrap gap-4">

            <a
              href="#coffee"
              className="bg-[#70452E] text-white px-8 py-4 rounded-full hover:bg-[#4F3020] transition-all duration-300"
            >
              Explore Our Coffee →
            </a>

            <a
              href="#about"
              className="border border-[#70452E] text-[#70452E] px-8 py-4 rounded-full hover:bg-[#70452E] hover:text-white transition-all duration-300"
            >
              Our Story
            </a>

          </div>

          <div className="flex gap-10 pt-6">
            <div>
              <h3 className="text-2xl font-serif text-[#70452E]">
                100%
              </h3>
              <p className="text-sm text-[#92765E]">
                Quality Beans
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-serif text-[#70452E]">
                Fresh
              </h3>
              <p className="text-sm text-[#92765E]">
                Every Single Day
              </p>
            </div>
          </div>

        </div>

        {/* Right Image */}
        <div className="relative">

          <img
            src="data:image/jpeg;base64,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"
            alt="Freshly brewed coffee"
            className="w-full h-[400px] md:h-[550px] object-cover rounded-2xl shadow-xl"
          />

          <div className="absolute bottom-6 left-6 bg-[#F5EFE6] px-6 py-4 rounded-xl shadow-lg">
            <p className="text-xs uppercase tracking-widest text-[#A47755]">
              Your Daily Ritual
            </p>
            <p className="font-serif text-xl text-[#70452E]">
              Made with Love.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero
