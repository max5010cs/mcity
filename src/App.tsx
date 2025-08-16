import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import ProductGrid from './components/ProductGrid';
import FeaturedSection from './components/FeaturedSection';
import Cart from './components/Cart';
import Footer from './components/Footer';
import { products } from './data/products';
import { useCart } from './hooks/useCart';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  
  const {
    cartItems,
    isCartOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    getTotalItems,
    openCart,
    closeCart
  } = useCart();

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const categoryMatch = selectedCategory === '' || product.category === selectedCategory;
      const brandMatch = selectedBrand === '' || product.brand === selectedBrand;
      return categoryMatch && brandMatch;
    });
  }, [selectedCategory, selectedBrand]);

  return (
    <div className="min-h-screen bg-white">
      <Header cartItemsCount={getTotalItems()} onCartClick={openCart} />
      
      <Hero />
      
      <FeaturedSection onAddToCart={addToCart} />
      
      {/* Products Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Barcha <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Mahsulotlar</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Eng keng tanlov va eng yaxshi narxlar bilan
            </p>
          </div>
          
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <CategoryFilter
                selectedCategory={selectedCategory}
                selectedBrand={selectedBrand}
                onCategoryChange={setSelectedCategory}
                onBrandChange={setSelectedBrand}
              />
            </div>
            
            <div className="lg:col-span-3">
              <ProductGrid products={filteredProducts} onAddToCart={addToCart} />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      
      <Cart
        isOpen={isCartOpen}
        onClose={closeCart}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
      />
    </div>
  );
}

export default App;