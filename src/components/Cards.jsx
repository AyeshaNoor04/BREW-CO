
// import React from 'react'

const Favorites = () => {

  const products = [
    {
      id: 1,
      name: 'Classic Espresso',
      description: 'Rich, bold and perfectly balanced coffee.',
      price: '$12.00',
      image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=800',
      tag: 'BEST SELLER'
    },
    {
      id: 2,
      name: 'Caramel Latte',
      description: 'Smooth espresso with creamy caramel notes.',
      price: '$15.00',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800',
      tag: 'POPULAR'
    },
    {
      id: 3,
      name: 'Cold Brew',
      description: 'Slow brewed, refreshing and naturally smooth.',
      price: '$14.00',
      image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800',
      tag: 'NEW'
    }
  ]

  return (
    <section id="coffee" className="bg-[#F5EFE6] px-6 md:px-12 py-20 md:py-28">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16 space-y-4">

          <p className="uppercase tracking-[0.3em] text-sm text-[#A47755] font-medium">
            Our Selection
          </p>

          <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#70452E]">
            Our Favorites
          </h2>

          <p className="text-[#806B59] max-w-xl mx-auto">
            Carefully crafted coffee, made with passion
            and served with love.
          </p>

        </div>

        {/* Product Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {products.map((product) => (

            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
            >

              {/* Product Image */}
              <div className="relative overflow-hidden">

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <span className="absolute top-5 left-5 bg-[#F5EFE6] text-[#70452E] text-xs tracking-widest px-4 py-2 rounded-full">
                  {product.tag}
                </span>

              </div>

              {/* Product Details */}
              <div className="p-7 space-y-4">

                <div className="flex justify-between items-center gap-3">

                  <h3 className="text-2xl font-serif font-bold text-[#70452E]">
                    {product.name}
                  </h3>

                  <span className="text-[#A47755] font-semibold whitespace-nowrap">
                    {product.price}
                  </span>

                </div>

                <p className="text-[#92765E] text-sm leading-relaxed">
                  {product.description}
                </p>

                <button className="w-full bg-[#70452E] text-white py-3 rounded-full hover:bg-[#4F3020] transition-colors duration-300">
                  Add to Cart +
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Favorites
