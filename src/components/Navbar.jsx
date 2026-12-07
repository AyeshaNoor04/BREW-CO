
// import React from 'react'

const Navbar = () => {
  return (
    <nav className="w-full bg-[#F5EFE6] px-6 md:px-12 py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="text-2xl font-serif font-bold text-[#70452E] tracking-wide">
          BREW <span className="text-[#A47755]">&</span> CO.
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-[#70452E]">
          <a href="#" className="hover:text-[#A47755] transition-colors duration-300">
            Home
          </a>

          <a href="#coffee" className="hover:text-[#A47755] transition-colors duration-300">
            Our Coffee
          </a>

          <a href="#about" className="hover:text-[#A47755] transition-colors duration-300">
            About
          </a>

          <a href="#contact" className="hover:text-[#A47755] transition-colors duration-300">
            Contact
          </a>
        </div>

        {/* CTA Button */}
        <a
          href="#coffee"
          className="bg-[#70452E] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#4F3020] transition-all duration-300 hover:shadow-lg"
        >
          Shop Now
        </a>

      </div>
    </nav>
  )
}

export default Navbar
