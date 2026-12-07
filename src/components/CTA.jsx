
// import React from 'react'

const CTA = () => {
  return (
    <section className="bg-[#70452E] px-6 md:px-12 py-20">

      <div className="max-w-5xl mx-auto text-center space-y-7">

        <p className="text-[#D8C2A5] uppercase tracking-[0.3em] text-sm">
          Your Perfect Coffee Awaits
        </p>

        <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#F5EFE6] leading-tight">
          Make Every Day
          <br />
          A Little More
          <span className="italic text-[#D8C2A5]"> Special.</span>
        </h2>

        <p className="text-[#E3D3C1] max-w-xl mx-auto leading-relaxed">
          Life is too short for ordinary coffee.
          Discover your new favourite blend with Brew & Co.
        </p>

        <a
          href="#coffee"
          className="inline-block bg-[#F5EFE6] text-[#70452E] px-9 py-4 rounded-full font-medium hover:bg-[#D8C2A5] transition-colors duration-300"
        >
          Explore Our Coffee →
        </a>

      </div>

    </section>
  )
}

export default CTA
