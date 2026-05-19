import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Trash2, Plus, Minus, Ticket, ShoppingBag, ArrowRight, Award, Truck, Store, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { coupons as defaultCoupons } from "../data/menuData";

const Cart = () => {
  const {
    user,
    cart,
    updateQuantity,
    removeFromCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    redeemPoints,
    setRedeemPoints,
    deliveryOption,
    setDeliveryOption,
    subtotal,
    couponDiscount,
    pointsRedeemedAmount,
    deliveryCharge,
    grandTotal,
    pointsEarned,
    maxRedeemablePoints
  } = useApp();

  const navigate = useNavigate();
  const [couponCodeInput, setCouponCodeInput] = useState("");
  const [couponMessage, setCouponMessage] = useState({ type: "", text: "" });

  const handleApplyCoupon = (e) => {
    e?.preventDefault();
    if (!couponCodeInput.trim()) return;

    const result = applyCoupon(couponCodeInput);
    if (result.success) {
      setCouponMessage({ type: "success", text: result.message });
      setCouponCodeInput("");
    } else {
      setCouponMessage({ type: "error", text: result.message });
    }

    // Auto-clear message after 4 seconds
    setTimeout(() => setCouponMessage({ type: "", text: "" }), 4000);
  };

  const handleQuickApply = (code) => {
    const result = applyCoupon(code);
    if (result.success) {
      setCouponMessage({ type: "success", text: result.message });
    } else {
      setCouponMessage({ type: "error", text: result.message });
    }
    setTimeout(() => setCouponMessage({ type: "", text: "" }), 4000);
  };

  const handleCheckout = () => {
    navigate("/payment");
  };

  if (cart.length === 0) {
    return (
      <div className="py-24 bg-cafe-dark min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="p-6 bg-cafe-wood/50 border border-cafe-border rounded-3xl mb-6 text-zinc-400"
        >
          <ShoppingBag className="w-16 h-16 text-cafe-amber mx-auto mb-2 animate-bounce" />
        </motion.div>
        <h2 className="text-3xl font-bold text-cafe-cream mb-3">Your Cart is Empty</h2>
        <p className="text-zinc-500 max-w-sm mb-8 leading-relaxed">
          Looks like you haven't added any coffee or delicious treats to your cart yet.
        </p>
        <Link
          to="/menu"
          className="bg-gradient-to-r from-cafe-amber to-cafe-gold text-cafe-dark hover:brightness-110 px-8 py-4 rounded-xl font-bold flex items-center space-x-2 transition-all shadow-lg shadow-cafe-amber/10"
        >
          <span>Browse Digital Menu</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12 bg-cafe-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-cafe-cream mb-8">Your Order Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-4 sm:p-5 rounded-2xl border border-cafe-border flex items-center justify-between gap-4"
              >
                {/* Product Thumbnail */}
                <div className="flex items-center space-x-4 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 border border-cafe-border"
                  />
                  <div className="min-w-0">
                    <h3 className="font-bold text-cafe-cream text-base sm:text-lg truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">{item.category}</p>
                    <p className="text-sm font-bold text-cafe-amber mt-1.5">₹{item.price}</p>
                  </div>
                </div>

                {/* Stepper and Delete */}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center bg-cafe-dark border border-cafe-border p-1 rounded-xl">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1.5 hover:bg-cafe-border text-zinc-400 hover:text-cafe-cream rounded-lg transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold text-sm text-cafe-cream px-3.5">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1.5 hover:bg-cafe-border text-zinc-400 hover:text-cafe-cream rounded-lg transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2.5 text-zinc-500 hover:text-red-400 hover:bg-red-950/20 rounded-xl transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}

            {/* Quick Coupons List Recommendation */}
            <div className="glass p-6 rounded-2xl border border-cafe-border space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-cafe-cream flex items-center space-x-1.5">
                <Ticket className="w-4 h-4 text-cafe-amber" />
                <span>Available Offers</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {defaultCoupons.map((c) => {
                  const isEligible = subtotal >= c.minCart;
                  return (
                    <div
                      key={c.code}
                      onClick={() => isEligible && handleQuickApply(c.code)}
                      className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                        appliedCoupon?.code === c.code
                          ? "bg-cafe-espresso/30 border-cafe-gold text-cafe-gold shadow-inner"
                          : isEligible
                          ? "bg-cafe-wood hover:bg-cafe-border/30 border-cafe-border text-zinc-300 hover:border-cafe-amber/40"
                          : "bg-cafe-wood/40 border-cafe-border/50 text-zinc-600 cursor-not-allowed opacity-50"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-extrabold text-sm tracking-wider text-cafe-amber">{c.code}</span>
                        <span className="text-[10px] bg-cafe-dark border border-white/5 px-2 py-0.5 rounded-md font-semibold text-zinc-400">
                          Min order: ₹{c.minCart}
                        </span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-zinc-400">{c.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Checkout Breakdown Sidebar */}
          <div className="space-y-6">
            
            {/* Delivery Option Toggle */}
            <div className="glass p-5 rounded-2xl border border-cafe-border">
              <h3 className="text-sm font-bold uppercase tracking-wider text-cafe-cream mb-4">
                Fullfillment Method
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setDeliveryOption("pickup")}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                    deliveryOption === "pickup"
                      ? "bg-cafe-espresso/30 border-cafe-gold text-cafe-gold"
                      : "bg-cafe-wood/50 border-cafe-border text-zinc-400 hover:text-cafe-cream"
                  }`}
                >
                  <Store className="w-5 h-5 mb-1" />
                  <span className="text-xs font-bold">Cafe Pickup</span>
                  <span className="text-[9px] text-zinc-500">Free</span>
                </button>
                
                <button
                  onClick={() => setDeliveryOption("delivery")}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                    deliveryOption === "delivery"
                      ? "bg-cafe-espresso/30 border-cafe-gold text-cafe-gold"
                      : "bg-cafe-wood/50 border-cafe-border text-zinc-400 hover:text-cafe-cream"
                  }`}
                >
                  <Truck className="w-5 h-5 mb-1" />
                  <span className="text-xs font-bold">Door Delivery</span>
                  <span className="text-[9px] text-zinc-500">₹40 fee</span>
                </button>
              </div>
            </div>

            {/* Loyalty Point Redeemer */}
            {user && (
              <div className="glass p-5 rounded-2xl border border-cafe-border">
                <h3 className="text-sm font-bold uppercase tracking-wider text-cafe-cream flex items-center space-x-1.5 mb-3">
                  <Award className="w-4.5 h-4.5 text-cafe-amber" />
                  <span>Redeem Loyalty Points</span>
                </h3>
                <div className="flex items-start space-x-3 bg-cafe-dark border border-cafe-border p-3.5 rounded-xl">
                  <input
                    type="checkbox"
                    id="redeem"
                    disabled={user.loyaltyPoints <= 0}
                    checked={redeemPoints}
                    onChange={(e) => setRedeemPoints(e.target.checked)}
                    className="w-4.5 h-4.5 rounded text-cafe-amber bg-cafe-dark border-cafe-border focus:ring-cafe-amber accent-cafe-amber cursor-pointer mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                  <label htmlFor="redeem" className="text-xs text-zinc-300 leading-normal cursor-pointer select-none">
                    <span className="font-bold text-cafe-cream block">
                      Redeem points (1p = ₹1)
                    </span>
                    You have <strong className="text-cafe-gold">{user.loyaltyPoints} points</strong> available. 
                    {maxRedeemablePoints > 0 && (
                      <span className="block text-cafe-amber font-semibold mt-1">
                        Apply max discount: -₹{maxRedeemablePoints}
                      </span>
                    )}
                  </label>
                </div>
              </div>
            )}

            {/* Price Calculations Card */}
            <div className="glass p-6 rounded-2xl border border-cafe-border space-y-4">
              <h3 className="text-base font-bold text-cafe-cream border-b border-cafe-border/50 pb-3">
                Order Summary
              </h3>

              {/* Promo input field */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo Code"
                  value={couponCodeInput}
                  onChange={(e) => setCouponCodeInput(e.target.value.toUpperCase())}
                  className="w-full bg-cafe-dark border border-cafe-border text-cafe-cream px-3 py-2 rounded-xl text-xs uppercase focus:outline-none focus:border-cafe-amber"
                />
                <button
                  type="submit"
                  className="bg-cafe-wood hover:bg-cafe-border border border-cafe-border text-cafe-cream px-4 py-2 rounded-xl text-xs font-bold transition-all"
                >
                  Apply
                </button>
              </form>

              {/* Status messages */}
              <AnimatePresence>
                {couponMessage.text && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`text-xs p-2.5 rounded-lg border ${
                      couponMessage.type === "success"
                        ? "bg-green-950/20 text-green-400 border-green-900/50"
                        : "bg-red-950/20 text-red-400 border-red-900/50"
                    }`}
                  >
                    {couponMessage.text}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Applied coupon badge */}
              {appliedCoupon && (
                <div className="flex items-center justify-between bg-cafe-espresso/20 border border-cafe-gold/30 text-cafe-gold px-3.5 py-2 rounded-xl text-xs font-semibold">
                  <span className="flex items-center space-x-1">
                    <Ticket className="w-3.5 h-3.5 text-cafe-amber" />
                    <span>Coupon: {appliedCoupon.code}</span>
                  </span>
                  <button onClick={removeCoupon} className="p-0.5 text-zinc-400 hover:text-red-400 rounded-md">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Price Details */}
              <div className="space-y-3 text-sm border-t border-cafe-border/50 pt-4">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Cart Subtotal</span>
                  <span className="text-cafe-cream font-medium">₹{subtotal}</span>
                </div>

                {couponDiscount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Coupon Savings</span>
                    <span>-₹{couponDiscount}</span>
                  </div>
                )}

                {pointsRedeemedAmount > 0 && (
                  <div className="flex justify-between text-cafe-gold">
                    <span>Loyalty Points Discount</span>
                    <span>-₹{pointsRedeemedAmount}</span>
                  </div>
                )}

                {deliveryOption === "delivery" && (
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Delivery Charge</span>
                    <span className="text-cafe-cream">₹{deliveryCharge}</span>
                  </div>
                )}

                <div className="flex justify-between items-center text-base font-extrabold text-cafe-cream border-t border-cafe-border/50 pt-4">
                  <span>Grand Total</span>
                  <span className="text-cafe-gold text-lg">₹{grandTotal}</span>
                </div>
              </div>

              {/* Loyalty points description */}
              {grandTotal > 0 && (
                <div className="flex items-center justify-center space-x-1.5 bg-cafe-espresso/20 border border-cafe-gold/10 p-2.5 rounded-xl text-xs font-medium text-cafe-gold text-center">
                  <Award className="w-4 h-4 text-cafe-amber" />
                  <span>You will earn <strong className="font-extrabold">{pointsEarned} points</strong> on this order</span>
                </div>
              )}

              <button
                onClick={handleCheckout}
                className="w-full bg-gradient-to-r from-cafe-amber to-cafe-gold text-cafe-dark hover:brightness-110 py-4 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all shadow-lg shadow-cafe-amber/10 mt-6"
              >
                <span>Proceed to Pay Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
