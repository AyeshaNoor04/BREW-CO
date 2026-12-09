
// import React from 'react'

const Features = () => {

  const features = [
    {
      id: 1,
      icon: '☕',
      title: 'Premium Quality',
      description: 'We use carefully selected coffee beans for the perfect taste.'
    },
    {
      id: 2,
      icon: '🌿',
      title: 'Fresh Ingredients',
      description: 'Every cup is prepared with fresh and quality ingredients.'
    },
    {
      id: 3,
      icon: '♡',
      title: 'Made With Love',
      description: 'Every coffee is crafted with passion and attention.'
    },
    {
      id: 4,
      icon: '✦',
      title: 'Daily Freshness',
      description: 'Enjoy freshly prepared coffee every single day.'
    }
  ]

  return (
    <section className="bg-[#EFE5D8] px-6 md:px-12 py-20">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">

          <p className="text-[#A47755] uppercase tracking-[0.3em] text-sm mb-4">
            The Brew Difference
          </p>

          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#70452E]">
            Why Choose Us?
          </h2>

          <p className="text-[#806B59] mt-4">
            Good coffee is just the beginning.
          </p>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((feature) => (

            <div
              key={feature.id}
              className="bg-[#F5EFE6] p-8 rounded-2xl text-center border border-[#E3D3C1] hover:-translate-y-2 hover:shadow-lg transition-all duration-300"
            >

              <div className="text-4xl mb-6 text-[#70452E]">
                {feature.icon}
              </div>

              <h3 className="text-xl font-serif font-bold text-[#70452E] mb-3">
                {feature.title}
              </h3>

              <p className="text-sm text-[#92765E] leading-relaxed">
                {feature.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Features
