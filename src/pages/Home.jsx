import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Coffee, Calendar, Award, ShieldCheck, ArrowRight, Sparkles, Smile, Flame } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { moods, menuItems } from "../data/menuData";
import { useApp } from "../context/AppContext";
import ThreeDCard from "../components/ThreeDCard";
import BrewLab from "../components/BrewLab";

const Home = () => {
  const { addToCart } = useApp();
  const [selectedMood, setSelectedMood] = useState(null);

  // Find recommendations based on selected mood
  const getRecommendations = () => {
    if (!selectedMood) return [];
    return menuItems.filter(item => item.moods && item.moods.includes(selectedMood.name));
  };

  const currentRecommendations = getRecommendations();

  // Custom animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 md:py-32 bg-gradient-to-br from-[#fcfcfb] via-[#f7f7f4] to-[#ebebeb] border-b border-stone-200 flex items-center">
        {/* Slate/Concrete countertop noise overlay */}
        <div className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none select-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noise\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.65\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noise)\"/%3E%3C/svg%3E')" }} />
        
        {/* Soft background warm glows */}
        <div className="absolute top-1/4 left-1/4 w-[450px] h-[250px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[200px] bg-amber-600/5 rounded-full blur-[90px] pointer-events-none" />

        {/* Scattered 3D Floating Coffee Beans */}
        <div className="absolute top-16 left-12 w-8 h-8 pointer-events-none opacity-25 hidden md:block animate-float-bean-1">
          <svg className="w-full h-full text-amber-950" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.7,8.3c-2.3-3.6-6.6-4.9-10.2-2.7c-3.6,2.3-4.9,6.6-2.7,10.2c2.3,3.6,6.6,4.9,10.2,2.7C20.6,16.2,21.9,11.9,19.7,8.3z M8.8,16.7c-0.6-0.9-0.8-2-0.5-3.1c0.3-1.1,1.1-2,2.1-2.4c1.1-0.5,2.4-0.4,3.3,0.3c0.3,0.2,0.5,0.5,0.5,0.9s-0.2,0.7-0.5,0.9c-0.9,0.5-1.5,1.5-1.5,2.5c0,0.5-0.2,1-0.6,1.2C10.7,17.5,9.6,17.5,8.8,16.7z" />
          </svg>
        </div>
        <div className="absolute bottom-20 left-1/3 w-7 h-7 pointer-events-none opacity-15 hidden md:block animate-float-bean-2">
          <svg className="w-full h-full text-amber-900" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.7,8.3c-2.3-3.6-6.6-4.9-10.2-2.7c-3.6,2.3-4.9,6.6-2.7,10.2c2.3,3.6,6.6,4.9,10.2,2.7C20.6,16.2,21.9,11.9,19.7,8.3z M8.8,16.7c-0.6-0.9-0.8-2-0.5-3.1c0.3-1.1,1.1-2,2.1-2.4c1.1-0.5,2.4-0.4,3.3,0.3c0.3,0.2,0.5,0.5,0.5,0.9s-0.2,0.7-0.5,0.9c-0.9,0.5-1.5,1.5-1.5,2.5c0,0.5-0.2,1-0.6,1.2C10.7,17.5,9.6,17.5,8.8,16.7z" />
          </svg>
        </div>
        <div className="absolute top-28 right-1/3 w-8 h-8 pointer-events-none opacity-20 hidden md:block animate-float-bean-2">
          <svg className="w-full h-full text-amber-950" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.7,8.3c-2.3-3.6-6.6-4.9-10.2-2.7c-3.6,2.3-4.9,6.6-2.7,10.2c2.3,3.6,6.6,4.9,10.2,2.7C20.6,16.2,21.9,11.9,19.7,8.3z M8.8,16.7c-0.6-0.9-0.8-2-0.5-3.1c0.3-1.1,1.1-2,2.1-2.4c1.1-0.5,2.4-0.4,3.3,0.3c0.3,0.2,0.5,0.5,0.5,0.9s-0.2,0.7-0.5,0.9c-0.9,0.5-1.5,1.5-1.5,2.5c0,0.5-0.2,1-0.6,1.2C10.7,17.5,9.6,17.5,8.8,16.7z" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Premium Copywriting */}
            <div className="lg:col-span-7 text-left space-y-6">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center space-x-2 bg-stone-200/80 border border-stone-300 text-amber-900 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                <span>Smart Artisanal Brews</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-4xl sm:text-6xl font-serif font-bold tracking-tight text-stone-900 leading-tight"
              >
                Fresh Coffee <br />
                In The <span className="bg-gradient-to-r from-amber-800 via-amber-700 to-amber-950 bg-clip-text text-transparent">Morning</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl"
              >
                Skip the queue. Visually layer your custom cup in 3D, reserve your table instantly, and redeem loyalty points on your favorite roasted blends.
              </motion.p>

              {/* Action Buttons Wrapper with Hand-drawn pointing arrow */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 pt-4 relative items-center sm:items-start"
              >
                <Link
                  to="/menu"
                  className="w-full sm:w-auto bg-amber-800 hover:bg-amber-900 text-white px-8 py-4 rounded-xl font-bold text-base shadow-xl shadow-amber-800/10 flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  <span>Explore Digital Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/bookings"
                  className="w-full sm:w-auto bg-stone-200 hover:bg-stone-300 border border-stone-300 text-stone-900 px-8 py-4 rounded-xl font-bold text-base flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  <span>Reserve a Table</span>
                </Link>

                {/* Custom Hand-Drawn SVG Arrow Pointing to Cup */}
                <svg className="absolute -right-28 -top-8 w-28 h-20 hidden xl:block text-amber-800/35 pointer-events-none" viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M10,45 Q45,20 85,55" strokeDasharray="4,4" />
                  <path d="M72,52 L85,55 L80,41" />
                </svg>
              </motion.div>
            </div>

            {/* Right Column: 3D Interactive Coffee cup & Rose Showcase */}
            <div className="lg:col-span-5 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full max-w-md"
              >
                <ThreeDCard className="w-full aspect-square bg-[#fafafa]/90 border border-stone-300 rounded-3xl p-6 flex items-center justify-center relative overflow-visible shadow-2xl hover:border-amber-700/30 transition-colors">
                  {/* Glowing halo behind cup */}
                  <div className="absolute inset-16 bg-gradient-to-tr from-amber-500/10 to-amber-700/5 rounded-full blur-3xl" />
                  
                  {/* Steam Rising Animation */}
                  <div className="absolute top-4 inset-x-0 h-16 flex justify-center space-x-2 pointer-events-none z-0">
                    <svg className="w-12 h-16 text-amber-800/15 animate-steam" style={{ animationDelay: "0s" }} viewBox="0 0 30 80" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M15,80 C10,60 20,40 15,20 C10,0 20,-20 15,-40" />
                    </svg>
                    <svg className="w-12 h-16 text-amber-800/15 animate-steam" style={{ animationDelay: "2s" }} viewBox="0 0 30 80" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M15,80 C20,60 10,40 15,20 C20,0 10,-20 15,-40" />
                    </svg>
                  </div>

                  {/* Coffee & Rose Image */}
                  <img
                    src="/premium_latte_rose.png"
                    alt="AromaHour premium coffee and rose"
                    className="w-[90%] h-[90%] object-contain z-10 animate-float drop-shadow-[0_20px_45px_rgba(120,53,4,0.15)] pointer-events-none select-none"
                    style={{ transform: "translateZ(30px)" }}
                  />

                  {/* 3D floating tag 1 */}
                  <div
                    className="absolute -left-6 bottom-16 bg-[#ffffff]/95 border border-stone-200 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg z-20 flex items-center space-x-2"
                    style={{ transform: "translateZ(50px)" }}
                  >
                    <span className="text-xl">🏆</span>
                    <div>
                      <span className="text-[9px] font-bold text-stone-500 block uppercase tracking-wider">Top Voted</span>
                      <span className="text-xs font-black text-stone-900">#1 Smart Brew</span>
                    </div>
                  </div>

                  {/* 3D floating tag 2 */}
                  <div
                    className="absolute -right-4 top-16 bg-[#ffffff]/95 border border-stone-200 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg z-20 flex items-center space-x-2"
                    style={{ transform: "translateZ(60px)" }}
                  >
                    <span className="text-xl">🌹</span>
                    <div>
                      <span className="text-[9px] font-bold text-stone-500 block uppercase tracking-wider">Artisan Blend</span>
                      <span className="text-xs font-black text-amber-900">Premium Roast</span>
                    </div>
                  </div>
                </ThreeDCard>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* BrewLab 3D Customizer (Unique Feature) */}
      <section className="py-20 bg-cafe-dark border-b border-cafe-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BrewLab />
        </div>
      </section>

      {/* Mood-Based Coffee Recommendation (Unique Feature) */}
      <section className="py-20 bg-cafe-wood/40 border-b border-cafe-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-cafe-cream mb-4">
              How are you feeling today?
            </h2>
            <p className="text-zinc-400">
              Select your mood and our Smart System will curate the perfect coffee and treat recommendation for you.
            </p>
          </div>

          {/* Mood Selector Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {moods.map((mood) => (
              <motion.button
                key={mood.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedMood(mood)}
                className={`flex flex-col items-center justify-center p-6 rounded-2xl border text-center transition-all ${
                  selectedMood?.name === mood.name
                    ? "bg-cafe-espresso/40 border-cafe-gold text-cafe-gold shadow-lg shadow-cafe-gold/5"
                    : "bg-cafe-wood/80 border-cafe-border hover:border-cafe-border/80 text-zinc-300"
                }`}
              >
                <span className="text-4xl mb-3 block" role="img" aria-label={mood.name}>
                  {mood.icon}
                </span>
                <span className="font-bold text-lg">{mood.name}</span>
              </motion.button>
            ))}
          </div>

          {/* Recommendations Display */}
          <AnimatePresence mode="wait">
            {selectedMood && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="glass p-8 rounded-3xl border border-cafe-border text-left"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-cafe-border/50 pb-6 mb-6">
                  <div className="space-y-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-cafe-amber">Smart Assistant Recommends</span>
                    <h3 className="text-2xl font-bold text-cafe-cream flex items-center space-x-2">
                      <span>Mood: {selectedMood.name}</span>
                      <span className="text-xl">{selectedMood.icon}</span>
                    </h3>
                    <p className="text-sm text-zinc-400 italic">
                      "{selectedMood.prompt}"
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {currentRecommendations.map((item) => (
                    <motion.div
                      key={item.id}
                      className="flex items-center space-x-4 bg-cafe-dark/50 p-4 rounded-xl border border-cafe-border/40 hover:border-cafe-gold/30 transition-all group"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 rounded-lg object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-cafe-cream truncate text-base">{item.name}</h4>
                          <span className="text-cafe-amber font-bold shrink-0 text-sm">₹{item.price}</span>
                        </div>
                        <p className="text-xs text-zinc-400 line-clamp-2 mt-1 leading-relaxed">
                          {item.description}
                        </p>
                        <button
                          onClick={() => addToCart(item)}
                          className="mt-2.5 bg-cafe-amber/15 hover:bg-cafe-amber text-cafe-amber hover:text-cafe-dark border border-cafe-amber/30 text-[11px] px-3.5 py-1.5 rounded-lg font-bold flex items-center space-x-1 transition-all"
                        >
                          <Coffee className="w-3.5 h-3.5" />
                          <span>Order This</span>
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-cafe-cream mb-4">
            A Better Café Experience
          </h2>
          <p className="text-zinc-400">
            Enjoy premium features designed to make ordering and visiting us a breeze.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Feature 1 */}
          <motion.div variants={itemVariants}>
            <ThreeDCard className="glass p-8 rounded-2xl text-center flex flex-col items-center h-full border border-cafe-border hover:border-cafe-gold/30 transition-colors">
              <div className="p-4 bg-cafe-amber/10 text-cafe-amber rounded-2xl mb-6 border border-cafe-amber/20">
                <Coffee className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-cafe-cream mb-3">Pre-Order & Customization</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Order your coffee ahead of time for quick pickup, or select door-step delivery. Customize milk, sugars, and ice options.
              </p>
            </ThreeDCard>
          </motion.div>

          {/* Feature 2 */}
          <motion.div variants={itemVariants}>
            <ThreeDCard className="glass p-8 rounded-2xl text-center flex flex-col items-center h-full border border-cafe-border hover:border-cafe-gold/30 transition-colors">
              <div className="p-4 bg-cafe-amber/10 text-cafe-amber rounded-2xl mb-6 border border-cafe-amber/20">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-cafe-cream mb-3">Earn Loyalty Rewards</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Earn 10 points for every ₹100 spent. Redeem points directly on checkout to save on your favorite latte and snacks.
              </p>
            </ThreeDCard>
          </motion.div>

          {/* Feature 3 */}
          <motion.div variants={itemVariants}>
            <ThreeDCard className="glass p-8 rounded-2xl text-center flex flex-col items-center h-full border border-cafe-border hover:border-cafe-gold/30 transition-colors">
              <div className="p-4 bg-cafe-amber/10 text-cafe-amber rounded-2xl mb-6 border border-cafe-amber/20">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-cafe-cream mb-3">Instant Table Booking</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Booking table slots is fully automated. Choose date, time-slot, and table capacity to receive an instant seating card.
              </p>
            </ThreeDCard>
          </motion.div>
        </motion.div>
      </section>

      {/* Promotional Call-to-action banner */}
      <section className="py-16 bg-gradient-to-r from-cafe-espresso/30 to-cafe-dark border-t border-b border-cafe-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-bold text-cafe-cream">First time ordering online?</h3>
            <p className="text-zinc-400 text-sm sm:text-base">
              Use code <strong className="text-cafe-amber font-semibold">FIRST50</strong> to get flat ₹50 off on orders above ₹150.
            </p>
          </div>
          <Link
            to="/coupons"
            className="bg-cafe-wood hover:bg-cafe-border/50 border border-cafe-border text-cafe-gold font-bold px-8 py-3.5 rounded-xl transition-all"
          >
            View All Coupons
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
