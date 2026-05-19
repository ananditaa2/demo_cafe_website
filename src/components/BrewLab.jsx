import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Coffee, Plus, Minus, Flame, Zap, Sparkles, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const BrewLab = () => {
  const { addToCart } = useApp();

  // Recipe states (parts: 0 - 3)
  const [espresso, setEspresso] = useState(1);
  const [milk, setMilk] = useState(1);
  const [foam, setFoam] = useState(1);
  const [caramel, setCaramel] = useState(0);
  const [chocolate, setChocolate] = useState(0);
  
  const [customName, setCustomName] = useState("");
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Math for calculations
  const totalParts = espresso + milk + foam + caramel + chocolate;
  
  // Pricing: base cup ₹60 + ingredient modifiers
  const basePrice = 70;
  const espressoPrice = espresso * 30;
  const milkPrice = milk > 0 ? 15 : 0;
  const syrupPrice = (caramel + chocolate) * 20;
  const currentPrice = basePrice + espressoPrice + milkPrice + syrupPrice;

  // Telemetry stats
  const caffeine = espresso * 64; // 64mg per shot
  const calories = (espresso * 5) + (milk * 80) + (caramel * 50) + (chocolate * 65) + (foam * 15);
  const sweetness = (caramel * 30) + (chocolate * 25); // sweetness scale index

  const handleIncrement = (setter, val) => {
    if (totalParts >= 8) return; // Cap total cup size
    if (val < 3) setter(val + 1);
  };

  const handleDecrement = (setter, val) => {
    if (val > 0) setter(val - 1);
  };

  const handleAddToOrder = () => {
    if (totalParts === 0) return;
    
    const customItem = {
      id: "CUST-" + Math.floor(1000 + Math.random() * 9000),
      name: customName.trim() || "My Crafted Brew",
      price: currentPrice,
      image: "https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?auto=format&fit=crop&q=80&w=200", // Rich latte art thumbnail
      description: `Visual Custom Recipe: ${espresso}x Espresso, ${milk}x Steamed Milk, ${foam}x Froth Foam${caramel > 0 ? `, ${caramel}x Caramel` : ""}${chocolate > 0 ? `, ${chocolate}x Chocolate` : ""}.`,
      category: "Coffee",
      isVeg: true
    };

    addToCart(customItem);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  // Compute percentage heights for rendering liquid layers
  const getHeights = () => {
    if (totalParts === 0) return { ch: 0, ca: 0, es: 0, mi: 0, fo: 0 };
    return {
      ch: (chocolate / totalParts) * 100,
      ca: (caramel / totalParts) * 100,
      es: (espresso / totalParts) * 100,
      mi: (milk / totalParts) * 100,
      fo: (foam / totalParts) * 100,
    };
  };

  const h = getHeights();

  return (
    <div className="glass p-8 rounded-3xl border border-cafe-border relative overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cafe-gold/5 rounded-full blur-2xl pointer-events-none" />

      <div className="text-center mb-10">
        <span className="text-[10px] font-bold text-cafe-amber uppercase tracking-widest bg-cafe-amber/10 px-3.5 py-1 rounded-full border border-cafe-amber/20 inline-flex items-center space-x-1">
          <Sparkles className="w-3 h-3 animate-spin" />
          <span>BrewLab 3D Studio</span>
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-cafe-cream mt-3.5">Craft Your Dream Brew</h2>
        <p className="text-xs text-zinc-400 max-w-lg mx-auto mt-2 leading-relaxed">
          Pour ingredients layer-by-layer. Our real-time visual system computes pricing, sweetness index, and caffeine levels.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        
        {/* Left column: Visual 3D Liquid Mug */}
        <div className="md:col-span-5 flex flex-col items-center justify-center bg-cafe-dark/40 border border-cafe-border/55 p-8 rounded-2xl relative min-h-[340px]">
          
          <div className="w-48 h-64 relative">
            {/* Visual Glass Mug container */}
            <div className="absolute inset-x-6 top-6 bottom-4 border-b-[6px] border-x-[5px] border-zinc-500/30 rounded-b-3xl relative overflow-hidden backdrop-blur-xs flex flex-col justify-end">
              
              {/* Stacked Liquid Layers */}
              {totalParts > 0 ? (
                <div className="w-full h-full flex flex-col justify-end select-none">
                  {/* FOAM LAYER */}
                  {foam > 0 && (
                    <motion.div
                      style={{ height: `${h.fo}%` }}
                      className="w-full bg-gradient-to-t from-zinc-100 to-white relative flex items-center justify-center"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ type: "spring", stiffness: 100 }}
                    >
                      <div className="absolute inset-0 bg-white/20 opacity-50 animate-pulse" />
                      <span className="text-[8px] font-bold text-zinc-600 z-10 uppercase tracking-wider scale-90">Foam</span>
                    </motion.div>
                  )}

                  {/* MILK LAYER */}
                  {milk > 0 && (
                    <motion.div
                      style={{ height: `${h.mi}%` }}
                      className="w-full bg-gradient-to-t from-[#f5ecd5] to-[#fcfaf2] relative flex items-center justify-center border-t border-white/20"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ type: "spring", stiffness: 100 }}
                    >
                      <div className="w-full h-1.5 absolute -top-1 bg-white/30 rounded-full blur-xs animate-wave" />
                      <span className="text-[8px] font-bold text-[#8c7456] z-10 uppercase tracking-wider scale-90">Milk</span>
                    </motion.div>
                  )}

                  {/* ESPRESSO LAYER */}
                  {espresso > 0 && (
                    <motion.div
                      style={{ height: `${h.es}%` }}
                      className="w-full bg-gradient-to-t from-[#22120b] to-[#452516] relative flex items-center justify-center border-t border-amber-950/20"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ type: "spring", stiffness: 100 }}
                    >
                      <div className="w-full h-1.5 absolute -top-1 bg-amber-600/30 rounded-full blur-xs animate-wave" />
                      <span className="text-[8px] font-bold text-cafe-gold z-10 uppercase tracking-wider scale-90">Espresso</span>
                    </motion.div>
                  )}

                  {/* CARAMEL LAYER */}
                  {caramel > 0 && (
                    <motion.div
                      style={{ height: `${h.ca}%` }}
                      className="w-full bg-gradient-to-t from-[#8f520b] to-[#c2841d] relative flex items-center justify-center"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ type: "spring", stiffness: 100 }}
                    >
                      <div className="w-full h-1 absolute -top-0.5 bg-yellow-400/30 rounded-full blur-xs animate-wave" />
                      <span className="text-[8px] font-bold text-amber-100 z-10 uppercase tracking-wider scale-90">Caramel</span>
                    </motion.div>
                  )}

                  {/* CHOCOLATE LAYER */}
                  {chocolate > 0 && (
                    <motion.div
                      style={{ height: `${h.ch}%` }}
                      className="w-full bg-gradient-to-t from-[#140b07] to-[#2f190e] relative flex items-center justify-center"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ type: "spring", stiffness: 100 }}
                    >
                      <span className="text-[8px] font-bold text-amber-900 z-10 uppercase tracking-wider scale-90">Cocoa</span>
                    </motion.div>
                  )}
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[10px] text-zinc-600 font-semibold uppercase tracking-wider">
                  Empty Glass
                </div>
              )}
            </div>

            {/* Glass Handle */}
            <div className="absolute right-0 top-1/4 bottom-1/4 w-7 border-y-[5px] border-r-[5px] border-zinc-500/30 rounded-r-2xl z-0" />
          </div>

          <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-4">
            Custom Layer Preview ({totalParts}/8 Parts)
          </div>
        </div>

        {/* Middle column: Interactive Controls */}
        <div className="md:col-span-4 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cafe-cream border-b border-cafe-border/50 pb-2 mb-4">
            Ingredients Ratio
          </h3>

          {/* Controller lists */}
          {[
            { label: "Espresso Shot", val: espresso, setter: setEspresso, color: "text-[#854d0e]" },
            { label: "Steamed Milk", val: milk, setter: setMilk, color: "text-[#c2410c]" },
            { label: "Froth Foam", val: foam, setter: setFoam, color: "text-zinc-400" },
            { label: "Caramel Drizzle", val: caramel, setter: setCaramel, color: "text-cafe-amber" },
            { label: "Chocolate Cocoa", val: chocolate, setter: setChocolate, color: "text-[#78350f]" }
          ].map((item) => (
            <div key={item.label} className="flex justify-between items-center bg-cafe-wood/50 p-2.5 rounded-xl border border-cafe-border/40">
              <span className={`text-xs font-bold ${item.color}`}>{item.label}</span>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleDecrement(item.setter, item.val)}
                  className="w-6 h-6 rounded-lg bg-cafe-dark border border-cafe-border hover:border-cafe-amber/50 flex items-center justify-center text-zinc-400 hover:text-cafe-cream transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-mono font-bold w-4 text-center text-cafe-cream">{item.val}</span>
                <button
                  onClick={() => handleIncrement(item.setter, item.val)}
                  className="w-6 h-6 rounded-lg bg-cafe-dark border border-cafe-border hover:border-cafe-amber/50 flex items-center justify-center text-zinc-400 hover:text-cafe-cream transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right column: Telemetry Metrics & Order triggers */}
        <div className="md:col-span-3 space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cafe-cream border-b border-cafe-border/50 pb-2">
            Brew Telemetry
          </h3>

          {/* Stats Badges */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="bg-cafe-wood p-3.5 rounded-xl border border-cafe-border/50 flex flex-col justify-between">
              <div className="flex items-center space-x-1.5 text-cafe-amber">
                <Zap className="w-4 h-4" />
                <span className="text-[8px] font-bold uppercase tracking-wider">Caffeine</span>
              </div>
              <span className="text-sm font-extrabold text-cafe-cream mt-2">{caffeine} mg</span>
            </div>
            
            <div className="bg-cafe-wood p-3.5 rounded-xl border border-cafe-border/50 flex flex-col justify-between">
              <div className="flex items-center space-x-1.5 text-green-400">
                <Flame className="w-4 h-4" />
                <span className="text-[8px] font-bold uppercase tracking-wider">Calories</span>
              </div>
              <span className="text-sm font-extrabold text-cafe-cream mt-2">{calories} kcal</span>
            </div>
          </div>

          {/* Sweetness Slider gauge */}
          <div className="space-y-1.5 bg-cafe-wood p-3.5 rounded-xl border border-cafe-border/50">
            <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-500 block">Sweetness Index</span>
            <div className="h-1.5 bg-cafe-dark rounded-full overflow-hidden relative border border-cafe-border/30 mt-1">
              <motion.div 
                className="h-full bg-gradient-to-r from-cafe-gold to-cafe-amber"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, sweetness)}%` }}
              />
            </div>
            <span className="text-[9px] text-zinc-400 mt-1 block text-right font-bold">
              {sweetness === 0 ? "Sugar-Free" : sweetness < 35 ? "Mildly Sweet" : sweetness < 75 ? "Sweet" : "Extra Sweet"}
            </span>
          </div>

          {/* Drink Name & Add Action */}
          <div className="space-y-4 border-t border-cafe-border/50 pt-4">
            <div>
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-2">Recipe Name</label>
              <input
                type="text"
                placeholder="Name your recipe..."
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                className="w-full bg-cafe-dark border border-cafe-border text-cafe-cream px-3 py-2.5 rounded-xl text-xs focus:outline-none focus:border-cafe-amber font-semibold placeholder:text-zinc-600"
              />
            </div>

            <div className="flex justify-between items-center text-xs font-bold text-zinc-400 border-b border-cafe-border/30 pb-3">
              <span>Price</span>
              <span className="text-lg font-extrabold text-cafe-gold">₹{currentPrice}</span>
            </div>

            <button
              onClick={handleAddToOrder}
              disabled={totalParts === 0}
              className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-all shadow-lg ${
                totalParts === 0
                  ? "bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700/30"
                  : addedFeedback
                  ? "bg-green-600 text-white"
                  : "bg-gradient-to-r from-cafe-amber to-cafe-gold text-cafe-dark hover:brightness-110 shadow-cafe-amber/10 cursor-pointer"
              }`}
            >
              <Coffee className="w-4 h-4" />
              <span>{addedFeedback ? "Brew Added to Cart!" : "Order Custom Brew"}</span>
            </button>
          </div>

        </div>
      </div>

    </div>
  );
};

export default BrewLab;
