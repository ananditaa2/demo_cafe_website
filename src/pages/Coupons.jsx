import React, { useState } from "react";
import { coupons } from "../data/menuData";
import { Ticket, Copy, Check, Info, Award } from "lucide-react";
import { motion } from "framer-motion";

const Coupons = () => {
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <div className="py-12 bg-cafe-dark min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-cafe-amber">Cafe Savings</span>
          <h1 className="text-4xl font-bold text-cafe-cream mt-2 mb-4">Exclusive Coupons</h1>
          <p className="text-zinc-400">
            Use these promo codes on checkout to avail flat discounts and percentage savings on your orders.
          </p>
        </div>

        {/* Coupons List */}
        <div className="space-y-6">
          {coupons.map((c, index) => {
            const isCopied = copiedCode === c.code;
            return (
              <motion.div
                key={c.code}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 sm:p-8 rounded-3xl border border-cafe-border flex flex-col md:flex-row items-stretch gap-6 relative overflow-hidden group hover:border-cafe-gold/30 transition-colors"
              >
                {/* Radial ticket notches inside borders (Aesthetic) */}
                <div className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-cafe-dark border-r border-cafe-border rounded-full z-10" />
                <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-cafe-dark border-l border-cafe-border rounded-full z-10" />

                {/* Left Section: Value Badge */}
                <div className="flex flex-col items-center justify-center bg-cafe-espresso/30 border border-cafe-gold/20 text-cafe-gold px-6 py-8 rounded-2xl md:w-44 text-center shrink-0">
                  <Ticket className="w-8 h-8 text-cafe-amber mb-2" />
                  <span className="text-3xl font-extrabold tracking-tight">
                    {c.type === "percent" ? `${c.value}%` : `₹${c.value}`}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mt-1">
                    OFF
                  </span>
                </div>

                {/* Middle Section: Coupon Info */}
                <div className="flex-1 flex flex-col justify-between py-1.5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="text-2xl font-extrabold text-cafe-cream tracking-wide uppercase font-mono">
                        {c.code}
                      </h3>
                      <span className="bg-cafe-wood border border-cafe-border text-zinc-400 px-3 py-1 rounded-md text-[10px] font-bold">
                        Min. Order: ₹{c.minCart}
                      </span>
                    </div>
                    <p className="text-zinc-300 text-sm leading-relaxed mb-4">
                      {c.description}
                    </p>
                  </div>

                  <div className="flex items-center space-x-1.5 text-xs text-zinc-500">
                    <Info className="w-3.5 h-3.5" />
                    <span>Apply during checkout. Not valid with other discounts.</span>
                  </div>
                </div>

                {/* Right Section: Copy Trigger */}
                <div className="flex items-center justify-center border-t md:border-t-0 md:border-l border-cafe-border/50 pt-4 md:pt-0 md:pl-6 shrink-0">
                  <button
                    onClick={() => handleCopy(c.code)}
                    className={`w-full md:w-36 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                      isCopied
                        ? "bg-green-950/20 text-green-400 border border-green-900/50"
                        : "bg-cafe-wood hover:bg-cafe-amber hover:text-cafe-dark border border-cafe-border text-cafe-cream hover:border-transparent cursor-pointer"
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Code Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Loyalty Program Reminder */}
        <div className="mt-12 bg-gradient-to-r from-cafe-espresso/20 to-cafe-dark border border-cafe-border/60 p-6 rounded-2xl flex items-center space-x-4">
          <div className="p-3 bg-cafe-amber/10 text-cafe-amber rounded-xl shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-cafe-cream mb-1">Double down on savings with Loyalty Rewards!</h4>
            <p className="text-xs text-zinc-400 leading-normal">
              Accumulate points on every order. Unlike coupon codes, loyalty points can be redeemed on ANY order size, even without reaching a minimum cart amount!
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Coupons;
