// 
// import React from 'react'

const About = () => {
  return (
    <section id="about" className="bg-[#EFE5D8] px-6 md:px-12 py-20 md:py-28">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Image */}
        <div className="relative">

          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1000"
            alt="Cozy coffee shop interior"
            className="w-full h-[400px] md:h-[550px] object-cover rounded-2xl"
          />

          <div className="absolute -bottom-6 -right-4 md:-right-8 bg-[#70452E] text-white p-6 md:p-8 rounded-xl">
            <h3 className="text-3xl font-serif">Since 2020</h3>
            <p className="text-sm text-[#E5D4C2] mt-2">
              Brewing happiness daily.
            </p>
          </div>

        </div>

        {/* Right Content */}
        <div className="space-y-7">

          <p className="uppercase tracking-[0.3em] text-sm text-[#A47755] font-medium">
            A Little About Us
          </p>

          <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#70452E] leading-tight">
            More Than Just
            <br />
            <span className="italic text-[#A47755]">
              A Cup of Coffee.
            </span>
          </h2>

          <p className="text-[#806B59] leading-relaxed text-lg">
            At Brew & Co., we believe coffee is more than
            just a morning ritual. It's a moment to pause,
            connect, and enjoy the little things in life.
          </p>

          <p className="text-[#806B59] leading-relaxed">
            From carefully selected beans to the perfect
            roast, every cup reflects our passion for
            quality, craftsmanship, and unforgettable
            coffee experiences.
          </p>

          <a
            href="#contact"
            className="inline-block bg-[#70452E] text-white px-8 py-4 rounded-full hover:bg-[#4F3020] transition-all duration-300"
          >
            Get to Know Us →
          </a>

        </div>

      </div>

    </section>
  )
}

export default About
