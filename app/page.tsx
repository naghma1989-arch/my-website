"use client";

import { useState } from "react";

export default function Home() {
  const products = [
    {
      id: 1,
      name: "Smart LED Lights",
      price: 39,
      image: "💡",
      description: "Modern RGB lights for gaming setups and bedrooms.",
    },
    {
      id: 2,
      name: "Wireless Headphones",
      price: 89,
      image: "🎧",
      description: "High-quality sound with noise cancellation.",
    },
    {
      id: 3,
      name: "Gaming Keyboard",
      price: 59,
      image: "⌨️",
      description: "Mechanical keyboard with customizable RGB lighting.",
    },
    {
      id: 4,
      name: "VR Headset",
      price: 199,
      image: "🥽",
      description: "Immersive virtual reality gaming experience.",
    },
  ];

  const [cart, setCart] = useState<any[]>([]);
  const [openCart, setOpenCart] = useState(false);

  const addToCart = (product: any) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index: number) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-6 border-b border-white/10">
        <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-300 to-purple-400 text-transparent bg-clip-text">
          Future Gadget Shop
        </h1>

        <button
          onClick={() => setOpenCart(!openCart)}
          className="relative px-5 py-2 rounded-xl bg-white text-black font-bold"
        >
          Cart

          <span className="absolute -top-2 -right-2 bg-cyan-400 text-black text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
            {cart.length}
          </span>
        </button>
      </nav>

      {/* Hero */}
      <section className="px-6 md:px-16 py-20 text-center">
        <h2 className="text-5xl md:text-7xl font-black leading-tight">
          Trending
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-400">
            Tech Store
          </span>
        </h2>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
          Buy trending gadgets, gaming accessories, smart devices, and futuristic tech.
        </p>
      </section>

      {/* Products */}
      <section className="px-6 md:px-16 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden hover:-translate-y-2 transition duration-300"
            >
              <div className="h-52 flex items-center justify-center text-7xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20">
                {product.image}
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-2xl font-bold">{product.name}</h3>

                  <span className="text-cyan-300 font-bold">
                    ${product.price}
                  </span>
                </div>

                <p className="text-gray-400 mb-6">
                  {product.description}
                </p>

                <button
                  onClick={() => addToCart(product)}
                  className="w-full py-3 rounded-2xl bg-white text-black font-bold hover:bg-cyan-300 transition"
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cart Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-zinc-900 border-l border-white/10 p-6 transition-transform duration-300 z-50 ${
          openCart ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Your Cart</h2>

          <button
            onClick={() => setOpenCart(false)}
            className="text-2xl"
          >
            ✕
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="text-gray-400">Your cart is empty.</p>
        ) : (
          <div className="space-y-4">
            {cart.map((item, index) => (
              <div
                key={index}
                className="p-4 rounded-2xl bg-white/5 border border-white/10"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-bold">{item.name}</h3>
                    <p className="text-cyan-300">${item.price}</p>
                  </div>

                  <button
                    onClick={() => removeFromCart(index)}
                    className="text-red-400"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="pt-6 border-t border-white/10">
              <div className="flex justify-between text-xl font-bold mb-6">
                <span>Total:</span>
                <span>${total}</span>
              </div>

              <button
                onClick={() =>
                  alert("Checkout system coming soon!")
                }
                className="w-full py-4 rounded-2xl bg-cyan-400 text-black font-black hover:scale-105 transition"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 text-center text-gray-500">
        © 2026 Future Gadget Shop
      </footer>
    </div>
  );
}