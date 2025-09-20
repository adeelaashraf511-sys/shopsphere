import { useState } from "react";
import { FaShoppingCart, FaHeadset } from "react-icons/fa";

const products = [
  { id: 1, name: "Wireless Headphones", price: "$59", image: "https://via.placeholder.com/150" },
  { id: 2, name: "Smart Watch", price: "$99", image: "https://via.placeholder.com/150" },
  { id: 3, name: "Gaming Mouse", price: "$39", image: "https://via.placeholder.com/150" },
  { id: 4, name: "Bluetooth Speaker", price: "$49", image: "https://via.placeholder.com/150" },
];

const Page = () => {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => setCartCount(cartCount + 1);

  return (
    <div className="relative bg-gray-50 min-h-screen font-sans">
      {/* Floating Icons */}
      <div className="fixed bottom-5 right-5 flex flex-col gap-4 z-50">
        <button className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition">
          <FaShoppingCart size={24} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
        </button>
        <button className="bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition">
          <FaHeadset size={24} />
        </button>
      </div>

      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 text-gray-900">Welcome to ShopSphere</h1>
          <p className="text-gray-600 mb-6 text-lg">
            Your ultimate online store for tech gadgets and accessories.
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition">
            Shop Now
          </button>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                <img src={product.image} alt={product.name} className="mb-4 w-full h-40 object-cover rounded" />
                <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.price}</p>
                <button
                  onClick={addToCart}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-full"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-900">Why Shop With Us?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded shadow hover:shadow-lg transition">
              <h3 className="font-semibold text-xl mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Get your products delivered quickly and safely.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded shadow hover:shadow-lg transition">
              <h3 className="font-semibold text-xl mb-2">24/7 Support</h3>
              <p className="text-gray-600">Our team is always ready to help you anytime.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded shadow hover:shadow-lg transition">
              <h3 className="font-semibold text-xl mb-2">Secure Payments</h3>
              <p className="text-gray-600">Safe and encrypted payment methods for peace of mind.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <p>&copy; 2025 ShopSphere. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Page;
