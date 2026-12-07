
import React from 'react'

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#292019] text-[#F5EFE6] px-6 md:px-12 pt-16 pb-8">

      <div className="max-w-7xl mx-auto">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-serif font-bold mb-5">
              BREW <span className="text-[#A47755]">&</span> CO.
            </h2>

            <p className="text-[#C5B4A2] text-sm leading-relaxed max-w-xs">
              Making every coffee moment special.
              Freshly roasted, carefully crafted and
              always served with love.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif mb-5">Quick Links</h3>

            <div className="flex flex-col gap-3 text-sm text-[#C5B4A2]">
              <a href="#" className="hover:text-white transition">Home</a>
              <a href="#coffee" className="hover:text-white transition">Our Coffee</a>
              <a href="#about" className="hover:text-white transition">About Us</a>
              <a href="#contact" className="hover:text-white transition">Contact</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-serif mb-5">Get In Touch</h3>

            <div className="flex flex-col gap-3 text-sm text-[#C5B4A2]">
              <p>hello@brewandco.com</p>
              <p>+1 234 567 890</p>
              <p>Monday - Saturday</p>
              <p>9:00 AM - 8:00 PM</p>
            </div>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-lg font-serif mb-5">Follow Us</h3>

            <div className="flex gap-5 text-sm text-[#C5B4A2]">
              <a href="#" className="hover:text-white transition">Instagram</a>
              <a href="#" className="hover:text-white transition">Facebook</a>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-[#594536] pt-7 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#A99582]">

          <p>© 2026 Brew & Co. All rights reserved.</p>

          <p>Made with ♡ and coffee.</p>

        </div>

      </div>

    </footer>
  )
}

export default Footer
