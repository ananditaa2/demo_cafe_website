import React, { createContext, useContext, useState, useEffect } from "react";
import { coupons as defaultCoupons } from "../data/menuData";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Authentication / User state (Persistent in localStorage)
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("cafe_user");
    return savedUser ? JSON.parse(savedUser) : {
      name: "Guest Foodie",
      email: "guest@aromahour.com",
      loyaltyPoints: 150, // default starter points
      isLoggedIn: true
    };
  });

  // Cart state
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cafe_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Booking state
  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem("cafe_bookings");
    return savedBookings ? JSON.parse(savedBookings) : [];
  });

  // Orders state
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("cafe_orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // Current applied coupon
  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    const savedCoupon = localStorage.getItem("cafe_coupon");
    return savedCoupon ? JSON.parse(savedCoupon) : null;
  });

  // Whether user wants to redeem loyalty points
  const [redeemPoints, setRedeemPoints] = useState(false);

  // Delivery / Pickup option
  const [deliveryOption, setDeliveryOption] = useState("pickup"); // 'pickup' or 'delivery'

  // Persist state in localStorage
  useEffect(() => {
    localStorage.setItem("cafe_user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("cafe_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("cafe_bookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem("cafe_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem("cafe_coupon", JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem("cafe_coupon");
    }
  }, [appliedCoupon]);

  // Auth helper functions
  const login = (email, password, name = "Premium Member") => {
    setUser({
      name: name || "Premium Member",
      email,
      loyaltyPoints: 120,
      isLoggedIn: true
    });
    setRedeemPoints(false);
  };

  const signup = (name, email, password) => {
    setUser({
      name,
      email,
      loyaltyPoints: 100, // Welcome points
      isLoggedIn: true
    });
    setRedeemPoints(false);
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setAppliedCoupon(null);
    setRedeemPoints(false);
    localStorage.removeItem("cafe_user");
    localStorage.removeItem("cafe_cart");
    localStorage.removeItem("cafe_coupon");
  };

  // Cart operations
  const addToCart = (item) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setRedeemPoints(false);
  };

  // Coupon handling
  const applyCoupon = (code) => {
    const coupon = defaultCoupons.find((c) => c.code.toUpperCase() === code.trim().toUpperCase());
    if (!coupon) {
      return { success: false, message: "Invalid Coupon Code" };
    }
    
    const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    if (cartSubtotal < coupon.minCart) {
      return { 
        success: false, 
        message: `Min order value for this coupon is ₹${coupon.minCart}. Add more items!` 
      };
    }

    setAppliedCoupon(coupon);
    return { success: true, message: `Coupon "${coupon.code}" applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  // Table Bookings
  const addBooking = (date, time, guests, name, contact) => {
    const newBooking = {
      id: "BK-" + Math.floor(1000 + Math.random() * 9000),
      date,
      time,
      guests,
      name,
      contact,
      tableNumber: Math.floor(1 + Math.random() * 15),
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  // Checkout Calculations
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  let couponDiscount = 0;
  if (appliedCoupon && subtotal >= appliedCoupon.minCart) {
    if (appliedCoupon.type === "percent") {
      couponDiscount = Math.round((subtotal * appliedCoupon.value) / 100);
    } else if (appliedCoupon.type === "flat") {
      couponDiscount = appliedCoupon.value;
    }
  }

  // 1 loyalty point = ₹1 discount. Cap it at subtotal minus coupon discount
  const availablePoints = user?.loyaltyPoints || 0;
  const maxRedeemablePoints = Math.min(availablePoints, Math.max(0, subtotal - couponDiscount));
  const pointsRedeemedAmount = redeemPoints ? maxRedeemablePoints : 0;

  const deliveryCharge = deliveryOption === "delivery" && subtotal > 0 ? 40 : 0;
  const grandTotal = Math.max(0, subtotal - couponDiscount - pointsRedeemedAmount + deliveryCharge);

  // Earning points: 10 points per ₹100 spent on final paid amount
  const pointsEarned = Math.round((grandTotal) * 0.1);

  // Complete Order placement
  const placeOrder = (paymentDetails) => {
    const newOrder = {
      id: "ORD-" + Math.floor(100000 + Math.random() * 900000),
      items: [...cart],
      subtotal,
      discount: couponDiscount,
      pointsRedeemed: pointsRedeemedAmount,
      deliveryCharge,
      total: grandTotal,
      deliveryOption,
      paymentMethod: paymentDetails.paymentMethod || "Razorpay (Test Mode)",
      paymentId: paymentDetails.razorpayPaymentId || "pay_mock_" + Math.random().toString(36).substring(7),
      timestamp: new Date().toISOString(),
      pointsEarned,
      status: "Preparing" // States: Preparing -> Out for Delivery / Ready for Pickup -> Completed
    };

    // Update user's loyalty points: deduct redeemed, add earned
    if (user) {
      setUser((prev) => ({
        ...prev,
        loyaltyPoints: Math.max(0, prev.loyaltyPoints - pointsRedeemedAmount + pointsEarned)
      }));
    }

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        login,
        signup,
        logout,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        bookings,
        addBooking,
        orders,
        placeOrder,
        updateOrderStatus,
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
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
