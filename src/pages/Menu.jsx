import React, { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import { menuItems } from "../data/menuData";
import { Search, ShoppingBag, Plus, Minus, Star, Flame, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThreeDCard from "../components/ThreeDCard";

const Menu = () => {
  const { cart, addToCart, updateQuantity } = useApp();

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [vegFilter, setVegFilter] = useState("All"); // 'All', 'Veg', 'NonVeg'
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(300);

  // Categories
  const categories = ["All", "Coffee", "Snacks", "Desserts"];

  // Helper to find quantity in cart
  const getItemQtyInCart = (itemId) => {
    const cartItem = cart.find((item) => item.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  // Filter Logic
  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      
      let matchesVeg = true;
      if (vegFilter === "Veg") matchesVeg = item.isVeg === true;
      if (vegFilter === "NonVeg") matchesVeg = item.isVeg === false;

      const matchesBestseller = !bestsellerOnly || item.isBestseller;
      const matchesPrice = item.price <= maxPrice;

      return matchesSearch && matchesCategory && matchesVeg && matchesBestseller && matchesPrice;
    });
  }, [searchQuery, selectedCategory, vegFilter, bestsellerOnly, maxPrice]);

  return (
    <div className="py-12 bg-cafe-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-cafe-amber">Digital Cafe Menu</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-cafe-cream mt-2 mb-4">Explore Our Menu</h1>
          <p className="text-zinc-400">
            Freshly brewed artisan drinks and warm snacks crafted by master baristas and chefs.
          </p>
        </div>

        {/* Filter Bar Controls */}
        <div className="glass p-6 rounded-3xl border border-cafe-border/80 mb-10 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400" />
              <input
                type="text"
                placeholder="Search coffee, desserts, snacks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-cafe-dark border border-cafe-border text-cafe-cream pl-10 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:border-cafe-amber transition-colors"
              />
            </div>

            {/* Veg / Non-Veg Toggle Tabs */}
            <div className="flex items-center bg-cafe-dark border border-cafe-border rounded-xl p-1">
              {["All", "Veg", "NonVeg"].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setVegFilter(mode)}
                  className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-colors ${
                    vegFilter === mode
                      ? "bg-cafe-wood text-cafe-amber border border-cafe-border"
                      : "text-zinc-400 hover:text-cafe-cream"
                  }`}
                >
                  {mode === "NonVeg" ? "Non-Veg Only" : mode === "Veg" ? "Veg Only" : "All Food"}
                </button>
              ))}
            </div>

            {/* Bestseller checkbox */}
            <div className="flex items-center space-x-3 bg-cafe-dark border border-cafe-border rounded-xl px-4 py-3">
              <input
                type="checkbox"
                id="bestseller"
                checked={bestsellerOnly}
                onChange={(e) => setBestsellerOnly(e.target.checked)}
                className="w-4 h-4 rounded text-cafe-amber bg-cafe-dark border-cafe-border focus:ring-cafe-amber accent-cafe-amber cursor-pointer"
              />
              <label htmlFor="bestseller" className="text-sm font-medium text-zinc-300 cursor-pointer select-none">
                Bestsellers Only 🏆
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center border-t border-cafe-border/50 pt-6">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                    selectedCategory === cat
                      ? "bg-gradient-to-r from-cafe-amber to-cafe-gold text-cafe-dark border-transparent shadow-lg shadow-cafe-amber/10"
                      : "bg-cafe-wood/50 border-cafe-border text-zinc-400 hover:text-cafe-cream hover:bg-cafe-wood"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Price Filter Slider */}
            <div className="flex items-center space-x-4">
              <span className="text-xs font-semibold text-zinc-400 uppercase shrink-0">Max Price:</span>
              <input
                type="range"
                min="100"
                max="300"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1.5 bg-cafe-dark rounded-lg appearance-none cursor-pointer accent-cafe-amber"
              />
              <span className="text-sm font-bold text-cafe-amber shrink-0 bg-cafe-wood/60 px-3 py-1.5 rounded-lg border border-cafe-border">
                ₹{maxPrice}
              </span>
            </div>
          </div>
        </div>

        {/* Menu Grid Items */}
        <AnimatePresence mode="wait">
          {filteredItems.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredItems.map((item) => {
                const qty = getItemQtyInCart(item.id);
                return (
                  <motion.div
                    key={item.id}
                    layout
                  >
                    <ThreeDCard className="glass rounded-3xl border border-cafe-border/60 overflow-hidden flex flex-col h-full group hover:border-cafe-amber/30 transition-colors">
                      {/* Image and Badge Container */}
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        
                        {/* Bestseller Badge */}
                        {item.isBestseller && (
                          <div className="absolute top-4 left-4 bg-gradient-to-r from-cafe-amber to-cafe-gold text-cafe-dark text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg flex items-center space-x-1">
                            <Star className="w-3 h-3 fill-cafe-dark" />
                            <span>Bestseller</span>
                          </div>
                        )}

                        {/* Veg / Non-Veg Indicator */}
                        <div className="absolute top-4 right-4 bg-cafe-dark/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex items-center space-x-1.5">
                          <span className={`w-2 h-2 rounded-full ${item.isVeg ? "bg-green-500" : "bg-red-500"}`} />
                          <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-wide">
                            {item.isVeg ? "Veg" : "Non-Veg"}
                          </span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="text-xl font-bold text-cafe-cream group-hover:text-cafe-amber transition-colors">
                            {item.name}
                          </h3>
                          <span className="text-lg font-bold text-cafe-gold shrink-0">
                            ₹{item.price}
                          </span>
                        </div>

                        <p className="text-sm text-zinc-400 line-clamp-3 mb-6 leading-relaxed flex-1">
                          {item.description}
                        </p>

                        {/* Add to Cart Stepper */}
                        <div className="mt-auto">
                          {qty > 0 ? (
                            <div className="flex items-center justify-between bg-cafe-wood/80 border border-cafe-border p-1.5 rounded-xl">
                              <button
                                onClick={() => updateQuantity(item.id, qty - 1)}
                                className="p-2 hover:bg-cafe-border text-zinc-400 hover:text-cafe-cream rounded-lg transition-colors cursor-pointer"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="font-bold text-sm text-cafe-cream px-4">{qty}</span>
                              <button
                                onClick={() => updateQuantity(item.id, qty + 1)}
                                className="p-2 hover:bg-cafe-border text-zinc-400 hover:text-cafe-cream rounded-lg transition-colors cursor-pointer"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => addToCart(item)}
                              className="w-full bg-cafe-wood hover:bg-cafe-amber hover:text-cafe-dark border border-cafe-border/80 hover:border-transparent text-cafe-cream font-bold py-3 rounded-xl text-sm flex items-center justify-center space-x-2 transition-all cursor-pointer"
                            >
                              <ShoppingBag className="w-4 h-4" />
                              <span>Add to Cart</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </ThreeDCard>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-cafe-wood/20 border border-cafe-border rounded-2xl"
            >
              <p className="text-zinc-500 mb-2">No menu items match your current filters.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                  setVegFilter("All");
                  setBestsellerOnly(false);
                  setMaxPrice(300);
                }}
                className="text-cafe-amber font-semibold hover:underline text-sm"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default Menu;
