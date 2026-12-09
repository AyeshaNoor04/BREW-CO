
const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 z-50 w-full px-6 md:px-12 lg:px-20">

      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-white/20 py-6">

        {/* LOGO */}
        <a
          href="#home"
          className="font-serif text-3xl font-bold tracking-tight text-white"
        >
          brew<span className="text-[#D5A46B]">.</span>co
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-9 md:flex">

          <a href="#home" className="text-xs uppercase tracking-widest text-white/80 transition hover:text-[#D5A46B]">Home</a>

          <a href="#about" className="text-xs uppercase tracking-widest text-white/80 transition hover:text-[#D5A46B]">About</a>

          <a href="#menu" className="text-xs uppercase tracking-widest text-white/80 transition hover:text-[#D5A46B]">Menu</a>

          <a href="#gallery" className="text-xs uppercase tracking-widest text-white/80 transition hover:text-[#D5A46B]">Gallery</a>

          <a href="#events" className="text-xs uppercase tracking-widest text-white/80 transition hover:text-[#D5A46B]">Events</a>

        </div>

        {/* RESERVATION BUTTON */}
        <a
          href="#reservation"
          className="hidden border border-white/60 px-6 py-3 text-xs uppercase tracking-widest text-white transition duration-300 hover:bg-white hover:text-[#2B211B] md:block"
        >
          Book a Table ↗
        </a>

        {/* MOBILE NAVIGATION */}
        <div className="flex flex-wrap justify-end gap-3 md:hidden">

          <a href="#home" className="text-[10px] uppercase tracking-wider text-white">Home</a>

          <a href="#menu" className="text-[10px] uppercase tracking-wider text-white">Menu</a>

          <a href="#about" className="text-[10px] uppercase tracking-wider text-white">About</a>

          <a href="#reservation" className="text-[10px] uppercase tracking-wider text-[#D5A46B]">Book ↗</a>

        </div>

      </div>
    </nav>
  )
}

export default Navbar
