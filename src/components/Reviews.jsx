
const Reviews = () => {
  return (
    <section className="bg-[#E9DFD2] px-6 py-24 md:px-12 lg:px-20 lg:py-32">

      <div className="mx-auto max-w-7xl">

        {/* HEADING */}
        <div className="mb-16 text-center">

          <p className="mb-5 text-xs uppercase tracking-[4px] text-[#A7774C]">
            WORDS FROM OUR PEOPLE
          </p>

          <h2 className="font-serif text-5xl text-[#211914] sm:text-6xl lg:text-7xl">
            Don't just take
            <span className="italic text-[#A7774C]"> our word.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#75675C]">
            The best part of what we do is seeing you come back.
            Here's what our coffee-loving community has to say.
          </p>

        </div>

        {/* REVIEWS GRID */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {/* REVIEW 1 */}
          <div className="flex flex-col justify-between bg-[#F5F0E8] p-8 sm:p-10">

            <div>
              <p className="text-lg tracking-[5px] text-[#B78350]">
                ★★★★★
              </p>

              <p className="mt-8 font-serif text-2xl leading-relaxed text-[#211914]">
                "The kind of place you walk into once and
                immediately want to make your regular spot."
              </p>

              <p className="mt-6 text-sm leading-7 text-[#75675C]">
                The coffee is incredible, the atmosphere is
                beautiful and the staff make you feel right at home.
              </p>
            </div>

            <div className="mt-10 border-t border-[#D8C7B4] pt-6">
              <h4 className="font-serif text-xl text-[#211914]">
                Sarah Ahmed
              </h4>

              <p className="mt-2 text-[10px] uppercase tracking-[2px] text-[#A7774C]">
                Regular Customer
              </p>
            </div>

          </div>

          {/* REVIEW 2 */}
          <div className="flex flex-col justify-between bg-[#211914] p-8 sm:p-10">

            <div>
              <p className="text-lg tracking-[5px] text-[#D5A46B]">
                ★★★★★
              </p>

              <p className="mt-8 font-serif text-2xl leading-relaxed text-[#F5F0E8]">
                "Their caramel latte is honestly something
                I think about way too often."
              </p>

              <p className="mt-6 text-sm leading-7 text-white/60">
                A beautiful little escape from a busy day.
                The interiors, the music and especially the coffee
                are just perfect.
              </p>
            </div>

            <div className="mt-10 border-t border-white/20 pt-6">
              <h4 className="font-serif text-xl text-[#F5F0E8]">
                Hamza Malik
              </h4>

              <p className="mt-2 text-[10px] uppercase tracking-[2px] text-[#D5A46B]">
                Coffee Enthusiast
              </p>
            </div>

          </div>

          {/* REVIEW 3 */}
          <div className="flex flex-col justify-between bg-[#F5F0E8] p-8 sm:p-10 md:col-span-2 lg:col-span-1">

            <div>
              <p className="text-lg tracking-[5px] text-[#B78350]">
                ★★★★★
              </p>

              <p className="mt-8 font-serif text-2xl leading-relaxed text-[#211914]">
                "Finally found a café that gets the little
                things right."
              </p>

              <p className="mt-6 text-sm leading-7 text-[#75675C]">
                Fresh pastries, thoughtful service and a
                peaceful atmosphere. It's my favourite weekend
                destination now.
              </p>
            </div>

            <div className="mt-10 border-t border-[#D8C7B4] pt-6">
              <h4 className="font-serif text-xl text-[#211914]">
                Areeba Khan
              </h4>

              <p className="mt-2 text-[10px] uppercase tracking-[2px] text-[#A7774C]">
                Weekend Regular
              </p>
            </div>

          </div>

        </div>

        {/* BOTTOM MESSAGE */}
        <div className="mt-14 text-center">
          <p className="font-serif text-xl italic text-[#A7774C]">
            Your next favourite coffee memory starts here.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Reviews
