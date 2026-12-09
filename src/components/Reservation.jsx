
const Reservation = () => {
  return (
    <section
      id="reservation"
      className="bg-[#E9DFD2] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center">

          <p className="mb-6 text-xs uppercase tracking-[4px] text-[#A7774C]">
            YOUR MOMENT STARTS HERE
          </p>

          <h2 className="font-serif text-5xl leading-tight text-[#211914] sm:text-6xl lg:text-7xl">
            Save a seat.
            <br />
            <span className="italic text-[#A7774C]">Stay awhile.</span>
          </h2>

          <p className="mt-8 max-w-md text-sm leading-8 text-[#75675C]">
            Whether it's a catch-up with friends, a quiet coffee
            date or a little celebration, we'd love to have you.
            Reserve your table and let us take care of the rest.
          </p>

          <div className="mt-12 border-t border-[#CDBBA8] pt-8">
            <p className="font-serif text-2xl italic text-[#493326]">
              "Good coffee tastes even better together."
            </p>

            <p className="mt-5 text-[10px] uppercase tracking-[3px] text-[#A7774C]">
              THE BREW & CO. PROMISE
            </p>
          </div>

        </div>

        {/* RESERVATION FORM */}
        <div className="bg-[#F5F0E8] p-7 sm:p-10 lg:p-12">

          <div className="mb-10">
            <p className="mb-3 text-xs uppercase tracking-[3px] text-[#A7774C]">
              BOOK YOUR TABLE
            </p>

            <h3 className="font-serif text-3xl text-[#211914] sm:text-4xl">
              We'd love to see you.
            </h3>
          </div>

          <form action="#" method="get" className="space-y-7">

            {/* NAME */}
            <div>
              <label
                htmlFor="name"
                className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#75675C]"
              >
                Your Name
              </label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                required
                className="w-full border-b border-[#CDBBA8] bg-transparent py-3 text-sm text-[#211914] outline-none transition placeholder:text-[#B7A99B] focus:border-[#A7774C]"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label
                htmlFor="email"
                className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#75675C]"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="your@email.com"
                required
                className="w-full border-b border-[#CDBBA8] bg-transparent py-3 text-sm text-[#211914] outline-none transition placeholder:text-[#B7A99B] focus:border-[#A7774C]"
              />
            </div>

            {/* DATE AND TIME */}
            <div className="grid gap-7 sm:grid-cols-2">

              <div>
                <label
                  htmlFor="date"
                  className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#75675C]"
                >
                  Date
                </label>

                <input
                  id="date"
                  type="date"
                  name="date"
                  required
                  className="w-full border-b border-[#CDBBA8] bg-transparent py-3 text-sm text-[#75675C] outline-none focus:border-[#A7774C]"
                />
              </div>

              <div>
                <label
                  htmlFor="time"
                  className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#75675C]"
                >
                  Time
                </label>

                <select
                  id="time"
                  name="time"
                  required
                  defaultValue=""
                  className="w-full border-b border-[#CDBBA8] bg-transparent py-3 text-sm text-[#75675C] outline-none focus:border-[#A7774C]"
                >
                  <option value="" disabled>Select time</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                  <option value="06:00 PM">06:00 PM</option>
                  <option value="08:00 PM">08:00 PM</option>
                </select>
              </div>

            </div>

            {/* GUESTS */}
            <div>
              <label
                htmlFor="guests"
                className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#75675C]"
              >
                Number of Guests
              </label>

              <select
                id="guests"
                name="guests"
                required
                defaultValue="2"
                className="w-full border-b border-[#CDBBA8] bg-transparent py-3 text-sm text-[#75675C] outline-none focus:border-[#A7774C]"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
              </select>
            </div>

            {/* MESSAGE */}
            <div>
              <label
                htmlFor="message"
                className="mb-3 block text-[10px] uppercase tracking-[2px] text-[#75675C]"
              >
                Special Request (Optional)
              </label>

              <textarea
                id="message"
                name="message"
                rows="3"
                placeholder="Anything we should know?"
                className="w-full resize-none border-b border-[#CDBBA8] bg-transparent py-3 text-sm text-[#211914] outline-none transition placeholder:text-[#B7A99B] focus:border-[#A7774C]"
              ></textarea>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="flex w-full items-center justify-between bg-[#211914] px-7 py-5 text-xs font-semibold uppercase tracking-[2px] text-[#F5F0E8] transition duration-300 hover:bg-[#A7774C]"
            >
              Request a Reservation
              <span className="text-lg">↗</span>
            </button>

            <p className="text-center text-[10px] leading-5 text-[#9A8878]">
              This is a demo form. No actual reservation will be submitted.
            </p>

          </form>

        </div>

      </div>
    </section>
  )
}

export default Reservation
