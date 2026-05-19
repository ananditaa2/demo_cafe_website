import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { CreditCard, ShieldCheck, Lock, Award, ArrowLeft, Loader2, Sparkles, QrCode, Smartphone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Payment = () => {
  const {
    user,
    cart,
    grandTotal,
    deliveryOption,
    appliedCoupon,
    pointsRedeemedAmount,
    deliveryCharge,
    placeOrder
  } = useApp();

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);
  
  // Form states for manual fallback payment
  const [simulatedMethod, setSimulatedMethod] = useState("card"); // 'card', 'upi', or 'qr'
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [upiId, setUpiId] = useState("");
  const [formErrors, setFormErrors] = useState({});

  // Dynamic script loader for Razorpay Checkout
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => setRazorpayLoaded(true);
    script.onerror = () => setRazorpayLoaded(false);
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // Format Card Number (adds spaces every 4 digits)
  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 16) value = value.slice(0, 16);
    let formatted = value.match(/.{1,4}/g)?.join(" ") || value;
    setCardNumber(formatted);
  };

  // Format Expiry Date (adds '/' after 2 digits)
  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setCardExpiry(value);
  };

  // Handle CVV input
  const handleCvvChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 3) value = value.slice(0, 3);
    setCardCvv(value);
  };

  const validateSimulatedForm = () => {
    const errors = {};
    if (simulatedMethod === "card") {
      if (!cardName.trim()) errors.cardName = "Required";
      if (cardNumber.replace(/\s/g, "").length !== 16) errors.cardNumber = "Invalid Card Number";
      if (!cardExpiry.includes("/") || cardExpiry.length !== 5) errors.cardExpiry = "Invalid Expiry";
      if (cardCvv.length !== 3) errors.cardCvv = "Invalid CVV";
    } else if (simulatedMethod === "upi") {
      if (!upiId.trim()) {
        errors.upiId = "UPI ID is required";
      } else if (!upiId.includes("@")) {
        errors.upiId = "Invalid UPI format (e.g. name@upi)";
      }
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Trigger Mock Processing
  const handleSimulatedPayment = (e) => {
    e?.preventDefault();
    if (!validateSimulatedForm()) return;

    setLoading(true);
    // Simulate server response delay
    setTimeout(() => {
      let methodLabel = "Credit Card";
      if (simulatedMethod === "upi") methodLabel = `UPI (${upiId})`;
      else if (simulatedMethod === "qr") methodLabel = "UPI QR Scan";

      const successfulOrder = placeOrder({
        razorpayPaymentId: `pay_${simulatedMethod}_mock_` + Math.random().toString(36).substring(7),
        paymentMethod: methodLabel
      });
      setLoading(false);
      navigate("/order-success", { state: { order: successfulOrder } });
    }, 2500);
  };

  // Razorpay Checkout Trigger
  const handleRazorpayPayment = () => {
    if (!razorpayLoaded) {
      // Fallback if Razorpay couldn't load (e.g. offline or adblocker)
      alert("Razorpay checkout is unavailable. Please use the simulated credit card option below.");
      return;
    }

    setLoading(true);

    const options = {
      key: "rzp_test_328xCafeDummyKey", // Standard Test Mode key
      amount: grandTotal * 100, // Amount is in currency subunits (Paisa in INR)
      currency: "INR",
      name: "AromaHour Café",
      description: `Payment for Order`,
      image: "https://images.unsplash.com/photo-151097252790b-af4f42d91017?auto=format&fit=crop&q=80&w=120",
      handler: function (response) {
        // Payment successful callback
        const successfulOrder = placeOrder({
          razorpayPaymentId: response.razorpay_payment_id
        });
        setLoading(false);
        navigate("/order-success", { state: { order: successfulOrder } });
      },
      prefill: {
        name: user?.name || "Guest Foodie",
        email: user?.email || "guest@aromahour.com",
        contact: "9999999999"
      },
      theme: {
        color: "#d97706" // Matches cafe-amber
      },
      modal: {
        ondismiss: function() {
          setLoading(false);
        }
      }
    };

    try {
      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    } catch (err) {
      console.error("Razorpay instance initialization failed:", err);
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-zinc-400 mb-4">No active cart to process checkout.</p>
        <button onClick={() => navigate("/menu")} className="text-cafe-amber hover:underline">
          Go back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="py-12 bg-cafe-dark min-h-screen relative">
      {/* Full-screen Loading Overlay for processing state */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-cafe-dark/90 backdrop-blur-md z-50 flex flex-col items-center justify-center text-center"
          >
            <Loader2 className="w-16 h-16 text-cafe-amber animate-spin mb-4" />
            <h3 className="text-2xl font-bold text-cafe-cream">Processing Transaction...</h3>
            <p className="text-sm text-zinc-500 mt-2">Connecting with Razorpay Secure Gateway</p>
            <div className="mt-4 flex items-center space-x-1.5 text-xs text-cafe-gold">
              <Lock className="w-3.5 h-3.5" />
              <span>128-bit SSL Encrypted Payment</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <button
          onClick={() => navigate("/cart")}
          className="flex items-center space-x-1.5 text-zinc-400 hover:text-cafe-cream mb-6 group transition-colors"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          <span className="text-sm font-semibold">Back to Cart</span>
        </button>

        <h1 className="text-3xl font-bold text-cafe-cream mb-8">Secure Checkout</h1>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
          
          {/* Checkout Order Summary Column */}
          <div className="md:col-span-2 glass p-6 rounded-2xl border border-cafe-border space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-cafe-cream border-b border-cafe-border/50 pb-3">
              Payment Breakdown
            </h3>
            
            <div className="space-y-2.5 text-xs text-zinc-400">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="text-cafe-cream">₹{grandTotal + pointsRedeemedAmount + (appliedCoupon ? 10 : 0) - deliveryCharge}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-green-400">
                  <span>Coupon Discounts</span>
                  <span>Applied</span>
                </div>
              )}
              {pointsRedeemedAmount > 0 && (
                <div className="flex justify-between text-cafe-gold">
                  <span>Loyalty Redeemed</span>
                  <span>-₹{pointsRedeemedAmount}</span>
                </div>
              )}
              {deliveryCharge > 0 && (
                <div className="flex justify-between">
                  <span>Delivery Charge</span>
                  <span>₹{deliveryCharge}</span>
                </div>
              )}
              <div className="flex justify-between items-center text-sm font-extrabold text-cafe-cream border-t border-cafe-border/30 pt-3.5">
                <span>Total Amount Due</span>
                <span className="text-cafe-gold text-base">₹{grandTotal}</span>
              </div>
            </div>

            {/* Quick check details */}
            <div className="bg-cafe-wood/60 border border-cafe-border p-3.5 rounded-xl text-center space-y-1">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest block">Receiving via</span>
              <span className="text-xs font-bold text-cafe-cream capitalize">{deliveryOption}</span>
            </div>
          </div>

          {/* Checkout Payments Methods Column */}
          <div className="md:col-span-3 space-y-6">
            
            {/* Razorpay Gateway Direct Button */}
            <div className="glass p-6 rounded-2xl border border-cafe-border/80 text-center space-y-4">
              <div className="flex items-center justify-center space-x-1.5 text-cafe-amber">
                <Sparkles className="w-5 h-5" />
                <span className="font-bold text-sm uppercase tracking-wider">Gateway Checkout</span>
              </div>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                Pay instantly using UPI, credit cards, debit cards, or net banking via Razorpay Test Mode.
              </p>
              
              <button
                onClick={handleRazorpayPayment}
                className="w-full bg-gradient-to-r from-cafe-amber to-cafe-gold text-cafe-dark hover:brightness-110 py-4 rounded-xl font-extrabold text-sm shadow-xl shadow-cafe-amber/10 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <ShieldCheck className="w-4.5 h-4.5" />
                <span>Pay ₹{grandTotal} with Razorpay</span>
              </button>
              
              {razorpayLoaded ? (
                <span className="text-[10px] text-green-500 font-semibold block">● Razorpay SDK Loaded successfully</span>
              ) : (
                <span className="text-[10px] text-zinc-500 block">Loading Razorpay Test SDK... (Or use simulated form below)</span>
              )}
            </div>

            {/* Simulated Payment Container */}
            <div className="glass p-6 rounded-2xl border border-cafe-border space-y-6">
              
              {/* Payment Methods Toggles */}
              <div className="flex border-b border-cafe-border/50 pb-4 justify-between items-center">
                <span className="font-bold text-xs uppercase tracking-wider text-cafe-cream flex items-center space-x-2">
                  <Lock className="w-4 h-4 text-cafe-amber" />
                  <span>Simulated Checkout</span>
                </span>
                
                {/* Method selector tabs */}
                <div className="flex bg-cafe-wood p-0.5 border border-cafe-border rounded-xl">
                  <button
                    type="button"
                    onClick={() => { setSimulatedMethod("card"); setFormErrors({}); }}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center space-x-1 cursor-pointer ${
                      simulatedMethod === "card" ? "bg-cafe-border text-cafe-gold" : "text-zinc-400 hover:text-cafe-cream"
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Card</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => { setSimulatedMethod("upi"); setFormErrors({}); }}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center space-x-1 cursor-pointer ${
                      simulatedMethod === "upi" ? "bg-cafe-border text-cafe-gold" : "text-zinc-400 hover:text-cafe-cream"
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>UPI</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => { setSimulatedMethod("qr"); setFormErrors({}); }}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center space-x-1 cursor-pointer ${
                      simulatedMethod === "qr" ? "bg-cafe-border text-cafe-gold" : "text-zinc-400 hover:text-cafe-cream"
                    }`}
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>QR Code</span>
                  </button>
                </div>
              </div>

              {/* CARD METHOD PANEL */}
              {simulatedMethod === "card" && (
                <form onSubmit={handleSimulatedPayment} className="space-y-6">
                  {/* Graphical Card Mockup */}
                  <div className="w-full bg-gradient-to-br from-neutral-800 to-zinc-900 border border-zinc-700/60 p-6 rounded-2xl aspect-[1.586] relative text-left shadow-2xl overflow-hidden flex flex-col justify-between max-w-sm mx-auto select-none">
                    {/* Accent glows */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-cafe-amber/10 rounded-full blur-2xl" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-cafe-gold/10 rounded-full blur-2xl" />

                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[9px] text-zinc-500 uppercase tracking-widest block font-semibold">AromaHour Premium Card</span>
                        <CreditCard className="w-9 h-9 text-cafe-gold/80 mt-1" />
                      </div>
                      <span className="text-xs font-bold text-cafe-gold">TEST CARD</span>
                    </div>

                    <div className="space-y-4">
                      {/* Card Number display */}
                      <div className="text-xl font-bold tracking-[0.18em] text-zinc-200 font-mono">
                        {cardNumber || "•••• •••• •••• ••••"}
                      </div>

                      <div className="flex justify-between items-end">
                        {/* Cardholder Name */}
                        <div className="min-w-0 pr-4">
                          <span className="text-[8px] text-zinc-500 uppercase tracking-widest block">Cardholder</span>
                          <span className="text-xs font-bold text-zinc-300 truncate block uppercase">
                            {cardName || "YOUR FULL NAME"}
                          </span>
                        </div>

                        {/* Expiry */}
                        <div className="shrink-0 text-right">
                          <span className="text-[8px] text-zinc-500 uppercase tracking-widest block">Expires</span>
                          <span className="text-xs font-bold text-zinc-300 block font-mono">
                            {cardExpiry || "MM/YY"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Form Input fields */}
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        className="w-full bg-cafe-dark border border-cafe-border text-cafe-cream px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-cafe-amber"
                      />
                      {formErrors.cardName && <span className="text-red-400 text-xs mt-1 block">{formErrors.cardName}</span>}
                    </div>

                    <div>
                      <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                        Card Number
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="4111 1111 1111 1111"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        className="w-full bg-cafe-dark border border-cafe-border text-cafe-cream px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-cafe-amber font-mono"
                      />
                      {formErrors.cardNumber && <span className="text-red-400 text-xs mt-1 block">{formErrors.cardNumber}</span>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="MM/YY"
                          value={cardExpiry}
                          onChange={handleExpiryChange}
                          className="w-full bg-cafe-dark border border-cafe-border text-cafe-cream px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-cafe-amber font-mono"
                        />
                        {formErrors.cardExpiry && <span className="text-red-400 text-xs mt-1 block">{formErrors.cardExpiry}</span>}
                      </div>

                      <div>
                        <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                          CVV / Security Code
                        </label>
                        <input
                          type="password"
                          required
                          placeholder="•••"
                          value={cardCvv}
                          onChange={handleCvvChange}
                          className="w-full bg-cafe-dark border border-cafe-border text-cafe-cream px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-cafe-amber font-mono"
                        />
                        {formErrors.cardCvv && <span className="text-red-400 text-xs mt-1 block">{formErrors.cardCvv}</span>}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-cafe-wood hover:bg-cafe-border border border-cafe-border text-cafe-cream font-bold py-3.5 rounded-xl text-sm flex items-center justify-center space-x-2 transition-all cursor-pointer"
                  >
                    <span>Process Simulated Payment</span>
                  </button>
                </form>
              )}

              {/* UPI METHOD PANEL */}
              {simulatedMethod === "upi" && (
                <form onSubmit={handleSimulatedPayment} className="space-y-6">
                  <div>
                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                      Enter UPI ID
                    </label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-3.5 w-4 h-4 text-zinc-500" />
                      <input
                        type="text"
                        required
                        placeholder="username@upi"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="w-full bg-cafe-dark border border-cafe-border text-cafe-cream pl-10 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:border-cafe-amber font-mono"
                      />
                    </div>
                    {formErrors.upiId && <span className="text-red-400 text-xs mt-1 block">{formErrors.upiId}</span>}
                    
                    {/* Fast selectors */}
                    <div className="flex flex-wrap gap-2 mt-3.5">
                      {["@okaxis", "@okhdfcbank", "@ybl", "@paytm"].map((handle) => (
                        <button
                          key={handle}
                          type="button"
                          onClick={() => {
                            const namePart = upiId.split("@")[0] || "anandita";
                            setUpiId(namePart + handle);
                          }}
                          className="bg-cafe-wood border border-cafe-border text-[10px] text-zinc-400 px-3 py-1.5 rounded-lg hover:text-cafe-gold hover:border-cafe-gold transition-all cursor-pointer font-mono"
                        >
                          {handle}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-cafe-wood/40 border border-cafe-border/50 p-4 rounded-xl text-xs text-zinc-400 leading-relaxed">
                    💡 **UPI Demo Mode**: Input a mock ID like `anandita@upi`. The payment state will simulate a secure payment request.
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-cafe-wood hover:bg-cafe-border border border-cafe-border text-cafe-cream font-bold py-3.5 rounded-xl text-sm flex items-center justify-center space-x-2 transition-all cursor-pointer"
                  >
                    <span>Process UPI Payment</span>
                  </button>
                </form>
              )}

              {/* QR SCAN PANEL */}
              {simulatedMethod === "qr" && (
                <div className="space-y-6 text-center">
                  <div className="w-[180px] h-[180px] mx-auto bg-white p-3.5 rounded-2xl border-4 border-cafe-gold/30 shadow-2xl relative">
                    {/* Aesthetic QR Code mockup using clean pure CSS and inline SVG */}
                    <svg className="w-full h-full text-zinc-900" viewBox="0 0 100 100" fill="currentColor">
                      {/* Quiet Zone Grid */}
                      <path d="M0,0h30v30h-30z M10,10h10v10h-10z M70,0h30v30h-30z M80,10h10v10h-10z M0,70h30v30h-30z M10,80h10v10h-10z" />
                      {/* Random pixels to look identical to real QR */}
                      <path d="M40,5h5v5h-5z M50,15h5v10h-5z M5,40h5v15h-5z M25,45h15v5h-15z M45,40h10v5h-10z M40,60h15v5h-15z M60,40h10v15h-10z M60,60h5v20h-5z M80,45h10v5h-10z M85,55h10v10h-10z M45,75h10v5h-10z M35,85h25v5h-25z M65,80h15v5h-15z" />
                      {/* Coffee bean logo overlay center */}
                      <rect x="38" y="38" width="24" height="24" rx="6" fill="#1b120f" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="50" cy="50" r="6" fill="#eab308" />
                    </svg>
                    
                    {/* Glowing outline around scanner */}
                    <div className="absolute inset-0 border border-cafe-amber/60 rounded-2xl pointer-events-none animate-pulse" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-cafe-cream">AromaHour Smart Scan</h4>
                    <p className="text-[11px] text-zinc-400 mt-1 max-w-sm mx-auto leading-relaxed">
                      Scan this QR code using GPay, PhonePe, or BHIM. Amount of **₹{grandTotal}** is pre-loaded.
                    </p>
                  </div>

                  <div className="bg-cafe-wood/40 border border-cafe-border/50 p-4 rounded-xl text-xs text-zinc-400 leading-relaxed max-w-sm mx-auto">
                    💡 **QR Verification**: After scanning the QR code, click the verification button below to trigger successful receipt processing.
                  </div>

                  <button
                    onClick={handleSimulatedPayment}
                    className="w-full bg-cafe-wood hover:bg-cafe-border border border-cafe-border text-cafe-cream font-bold py-3.5 rounded-xl text-sm flex items-center justify-center space-x-2 transition-all cursor-pointer"
                  >
                    <QrCode className="w-4 h-4 text-cafe-amber" />
                    <span>Verify QR Payment Status</span>
                  </button>
                </div>
              )}

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
