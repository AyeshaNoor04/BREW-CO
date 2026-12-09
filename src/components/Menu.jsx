
const Menu = () => {
  return (
    <section
      id="menu"
      className="bg-[#211914] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">

          <div>
            <p className="mb-6 text-xs uppercase tracking-[4px] text-[#D5A46B]">
              A CUP FOR EVERY MOOD
            </p>

            <h2 className="font-serif text-5xl leading-tight text-[#F5F0E8] sm:text-6xl lg:text-7xl">
              The good
              <br />
              <span className="italic text-[#D5A46B]">stuff.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-8 text-white/60">
            From your everyday espresso to something a little more special,
            there's always a good reason to stay for one more cup.
          </p>

        </div>

        {/* MENU CONTENT */}
        <div className="grid gap-16 lg:grid-cols-2">

          {/* COFFEE MENU */}
          <div>
            <div className="mb-8 flex items-center justify-between border-b border-white/20 pb-5">
              <h3 className="font-serif text-3xl text-[#F5F0E8]">
                Coffee
              </h3>
              <span className="text-xs uppercase tracking-[3px] text-[#D5A46B]">
                01 — 04
              </span>
            </div>

            <div className="space-y-8">

              <div className="flex justify-between gap-6">
                <div>
                  <h4 className="font-serif text-xl text-[#F5F0E8]">Espresso</h4>
                  <p className="mt-2 text-sm leading-6 text-white/50">
                    Rich, bold and beautifully balanced.
                  </p>
                </div>
                <p className="shrink-0 text-sm text-[#D5A46B]">Rs. 450</p>
              </div>

              <div className="flex justify-between gap-6">
                <div>
                  <h4 className="font-serif text-xl text-[#F5F0E8]">Cappuccino</h4>
                  <p className="mt-2 text-sm leading-6 text-white/50">
                    A smooth espresso with velvety milk foam.
                  </p>
                </div>
                <p className="shrink-0 text-sm text-[#D5A46B]">Rs. 650</p>
              </div>

              <div className="flex justify-between gap-6">
                <div>
                  <h4 className="font-serif text-xl text-[#F5F0E8]">Caramel Latte</h4>
                  <p className="mt-2 text-sm leading-6 text-white/50">
                    Creamy espresso with a sweet caramel finish.
                  </p>
                </div>
                <p className="shrink-0 text-sm text-[#D5A46B]">Rs. 750</p>
              </div>

              <div className="flex justify-between gap-6">
                <div>
                  <h4 className="font-serif text-xl text-[#F5F0E8]">Cold Brew</h4>
                  <p className="mt-2 text-sm leading-6 text-white/50">
                    Slow-steeped coffee, served chilled.
                  </p>
                </div>
                <p className="shrink-0 text-sm text-[#D5A46B]">Rs. 700</p>
              </div>

            </div>
          </div>

          {/* FOOD MENU */}
          <div>
            <div className="mb-8 flex items-center justify-between border-b border-white/20 pb-5">
              <h3 className="font-serif text-3xl text-[#F5F0E8]">
                Something to eat
              </h3>
              <span className="text-xs uppercase tracking-[3px] text-[#D5A46B]">
                05 — 08
              </span>
            </div>

            <div className="space-y-8">

              <div className="flex justify-between gap-6">
                <div>
                  <h4 className="font-serif text-xl text-[#F5F0E8]">Butter Croissant</h4>
                  <p className="mt-2 text-sm leading-6 text-white/50">
                    Flaky, golden and baked fresh every morning.
                  </p>
                </div>
                <p className="shrink-0 text-sm text-[#D5A46B]">Rs. 500</p>
              </div>

              <div className="flex justify-between gap-6">
                <div>
                  <h4 className="font-serif text-xl text-[#F5F0E8]">Avocado Toast</h4>
                  <p className="mt-2 text-sm leading-6 text-white/50">
                    Sourdough toast with creamy avocado.
                  </p>
                </div>
                <p className="shrink-0 text-sm text-[#D5A46B]">Rs. 850</p>
              </div>

              <div className="flex justify-between gap-6">
                <div>
                  <h4 className="font-serif text-xl text-[#F5F0E8]">Chocolate Brownie</h4>
                  <p className="mt-2 text-sm leading-6 text-white/50">
                    Rich chocolate goodness in every bite.
                  </p>
                </div>
                <p className="shrink-0 text-sm text-[#D5A46B]">Rs. 550</p>
              </div>

              <div className="flex justify-between gap-6">
                <div>
                  <h4 className="font-serif text-xl text-[#F5F0E8]">Classic Cheesecake</h4>
                  <p className="mt-2 text-sm leading-6 text-white/50">
                    Smooth, creamy and made to enjoy slowly.
                  </p>
                </div>
                <p className="shrink-0 text-sm text-[#D5A46B]">Rs. 750</p>
              </div>

            </div>
          </div>

        </div>

        {/* BOTTOM NOTE */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/20 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs tracking-wide text-white/50">
            All good things are made fresh. Prices are in PKR.
          </p>

          <a
            href="#reservation"
            className="border border-[#D5A46B] px-7 py-4 text-xs uppercase tracking-[2px] text-[#D5A46B] transition duration-300 hover:bg-[#D5A46B] hover:text-[#211914]"
          >
            Save me a seat ↗
          </a>
        </div>

      </div>
    </section>
  )
}

export default Menu
