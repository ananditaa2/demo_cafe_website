import React, { useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { CheckCircle2, Clock, Truck, Store, MapPin, Coffee, ArrowRight, Award, Receipt } from "lucide-react";
import { motion } from "framer-motion";

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orders } = useApp();

  // Find the current order (prefer the navigated one, fallback to most recent)
  const currentOrder = location.state?.order || orders[0];

  useEffect(() => {
    // If no order exists at all, redirect to menu
    if (!currentOrder) {
      navigate("/menu");
    }
  }, [currentOrder, navigate]);

  if (!currentOrder) return null;

  // Define tracking steps based on delivery option
  const steps = [
    { label: "Received", icon: Receipt, desc: "Order details received" },
    { label: "Preparing", icon: Coffee, desc: "Crafting your selection" },
    {
      label: currentOrder.deliveryOption === "delivery" ? "Out for Delivery" : "Ready for Pickup",
      icon: currentOrder.deliveryOption === "delivery" ? Truck : Store,
      desc: currentOrder.deliveryOption === "delivery" ? "Delivery rider assigned" : "Collect from counter"
    },
    { label: "Completed", icon: CheckCircle2, desc: "Order fulfilled" }
  ];

  // Map order status to active step index
  const getActiveStepIndex = (status) => {
    switch (status) {
      case "Received": return 0;
      case "Preparing": return 1;
      case "Out for Delivery":
      case "Ready for Pickup": return 2;
      case "Completed": return 3;
      default: return 1;
    }
  };

  const activeIndex = getActiveStepIndex(currentOrder.status);

  return (
    <div className="py-12 bg-cafe-dark min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Success Header */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-20 h-20 bg-green-950/20 text-green-400 rounded-full border border-green-900/50 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 className="w-12 h-12" />
          </motion.div>
          
          <h1 className="text-3xl sm:text-4xl font-bold text-cafe-cream">Payment Successful!</h1>
          <p className="text-zinc-400 mt-2">
            Your coffee is being crafted. Order ID: <strong className="text-cafe-cream font-mono">{currentOrder.id}</strong>
          </p>
        </div>

        {/* Live Order Tracker */}
        <div className="glass p-6 sm:p-8 rounded-3xl border border-cafe-border mb-8">
          <h3 className="text-sm font-bold uppercase tracking-wider text-cafe-cream border-b border-cafe-border/50 pb-3 mb-6">
            Live Order Status
          </h3>

          <div className="grid grid-cols-4 gap-2 relative">
            {/* Connecting lines */}
            <div className="absolute top-6 left-[12%] right-[12%] h-0.5 bg-cafe-border pointer-events-none z-0" />
            <motion.div 
              className="absolute top-6 left-[12%] h-0.5 bg-cafe-gold pointer-events-none z-0"
              initial={{ width: 0 }}
              animate={{ width: `${(activeIndex / (steps.length - 1)) * 76}%` }}
              transition={{ duration: 1 }}
            />

            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              const isPast = idx < activeIndex;
              const isCurrent = idx === activeIndex;
              
              return (
                <div key={step.label} className="flex flex-col items-center text-center relative z-10">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all ${
                    isPast
                      ? "bg-cafe-gold text-cafe-dark border-cafe-gold"
                      : isCurrent
                      ? "bg-cafe-espresso text-cafe-gold border-cafe-gold shadow-lg shadow-cafe-gold/20 animate-pulse"
                      : "bg-cafe-dark text-zinc-600 border-cafe-border"
                  }`}>
                    <StepIcon className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] sm:text-xs font-bold mt-3 block ${
                    isCurrent ? "text-cafe-gold" : isPast ? "text-cafe-cream" : "text-zinc-500"
                  }`}>
                    {step.label}
                  </span>
                  <span className="hidden sm:block text-[8px] text-zinc-500 mt-1 max-w-[100px] leading-tight">
                    {step.desc}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-8 border-t border-cafe-border/50 pt-4 flex flex-col sm:flex-row justify-between items-center text-xs text-zinc-400 gap-2">
            <span>Fulfilled via: <strong className="text-cafe-cream uppercase">{currentOrder.deliveryOption}</strong></span>
            {currentOrder.deliveryOption === "delivery" ? (
              <span className="flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-cafe-amber" />
                <span>Est. Delivery: 25-35 Mins</span>
              </span>
            ) : (
              <span>Est. Ready: 10-15 Mins</span>
            )}
          </div>
        </div>

        {/* Receipt & Points Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
          {/* Points earned badge */}
          <div className="md:col-span-2 bg-gradient-to-br from-cafe-espresso/30 to-cafe-dark border border-cafe-gold/30 p-6 rounded-2xl text-center space-y-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-cafe-gold/5 rounded-full blur-xl" />
            <Award className="w-10 h-10 text-cafe-amber mx-auto" />
            <div>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest block">Loyalty Points Gained</span>
              <span className="text-3xl font-extrabold text-cafe-gold">+{currentOrder.pointsEarned}</span>
            </div>
            <p className="text-[10px] text-zinc-400 leading-normal">
              Earned at 10% rate on paid amount. Points can be redeemed for discounts on your next espresso.
            </p>
          </div>

          {/* Detailed Receipt Breakdown */}
          <div className="md:col-span-3 glass p-6 rounded-2xl border border-cafe-border space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-cafe-cream border-b border-cafe-border/50 pb-3">
              Order Receipt
            </h3>

            {/* List items */}
            <div className="space-y-3 max-h-40 overflow-y-auto pr-1">
              {currentOrder.items.map((item) => (
                <div key={item.id} className="flex justify-between text-xs">
                  <div className="min-w-0 pr-2">
                    <span className="font-bold text-cafe-cream truncate block">
                      {item.name} <span className="text-zinc-500 font-normal">x{item.quantity}</span>
                    </span>
                  </div>
                  <span className="text-zinc-300 font-medium shrink-0">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className="space-y-2 text-xs border-t border-cafe-border/30 pt-3.5">
              <div className="flex justify-between text-zinc-500">
                <span>Subtotal</span>
                <span>₹{currentOrder.subtotal}</span>
              </div>
              {currentOrder.discount > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Coupon Discount</span>
                  <span>-₹{currentOrder.discount}</span>
                </div>
              )}
              {currentOrder.pointsRedeemed > 0 && (
                <div className="flex justify-between text-cafe-gold">
                  <span>Loyalty Points Redeemed</span>
                  <span>-₹{currentOrder.pointsRedeemed}</span>
                </div>
              )}
              {currentOrder.deliveryCharge > 0 && (
                <div className="flex justify-between text-zinc-500">
                  <span>Delivery Charge</span>
                  <span>₹{currentOrder.deliveryCharge}</span>
                </div>
              )}
              <div className="flex justify-between items-center text-sm font-extrabold text-cafe-cream border-t border-cafe-border/30 pt-3.5">
                <span>Total Paid</span>
                <span className="text-cafe-gold">₹{currentOrder.total}</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link
            to="/menu"
            className="flex-1 bg-gradient-to-r from-cafe-amber to-cafe-gold text-cafe-dark hover:brightness-110 py-3.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-all"
          >
            <span>Order Something Else</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/admin"
            className="flex-1 bg-cafe-wood hover:bg-cafe-border/50 border border-cafe-border text-cafe-cream py-3.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-all"
          >
            <span>Track in Admin Dashboard</span>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default OrderSuccess;
