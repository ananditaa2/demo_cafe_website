import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { DollarSign, ShoppingBag, Calendar, Users, ChevronRight, Clock, MapPin, Check, User, Phone } from "lucide-react";
import { motion } from "framer-motion";

const Admin = () => {
  const { orders, bookings, updateOrderStatus } = useApp();
  const [activeTab, setActiveTab] = useState("orders"); // 'orders' or 'bookings'

  // Calculate statistics
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const totalBookings = bookings.length;

  const stats = [
    { label: "Total Revenue", value: `₹${totalRevenue}`, icon: DollarSign, color: "text-green-400" },
    { label: "Active Orders", value: totalOrders, icon: ShoppingBag, color: "text-cafe-amber" },
    { label: "Table Bookings", value: totalBookings, icon: Calendar, color: "text-cafe-gold" }
  ];

  // Helper to advance order status
  const advanceStatus = (orderId, currentStatus, deliveryOption) => {
    let nextStatus = "";
    if (currentStatus === "Preparing") {
      nextStatus = deliveryOption === "delivery" ? "Out for Delivery" : "Ready for Pickup";
    } else if (currentStatus === "Out for Delivery" || currentStatus === "Ready for Pickup") {
      nextStatus = "Completed";
    }
    
    if (nextStatus) {
      updateOrderStatus(orderId, nextStatus);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Preparing": return "bg-amber-950/20 text-amber-500 border-amber-900/40";
      case "Out for Delivery":
      case "Ready for Pickup": return "bg-blue-950/20 text-blue-400 border-blue-900/40";
      case "Completed": return "bg-green-950/20 text-green-400 border-green-900/50";
      default: return "bg-zinc-800 text-zinc-400 border-zinc-700";
    }
  };

  return (
    <div className="py-12 bg-cafe-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="border-b border-cafe-border pb-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-cafe-cream">Admin Telemetry</h1>
            <p className="text-xs text-zinc-500 mt-1">
              Real-time monitoring of cafe orders, tables availability, and bookings log.
            </p>
          </div>

          {/* Toggle Tab */}
          <div className="flex bg-cafe-wood border border-cafe-border p-1 rounded-xl shrink-0 self-start md:self-center">
            <button
              onClick={() => setActiveTab("orders")}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors ${
                activeTab === "orders" ? "bg-cafe-border text-cafe-gold" : "text-zinc-400 hover:text-cafe-cream"
              }`}
            >
              Manage Orders ({totalOrders})
            </button>
            <button
              onClick={() => setActiveTab("bookings")}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors ${
                activeTab === "bookings" ? "bg-cafe-border text-cafe-gold" : "text-zinc-400 hover:text-cafe-cream"
              }`}
            >
              Table Bookings ({totalBookings})
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="glass p-6 rounded-2xl border border-cafe-border flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-semibold">{stat.label}</span>
                  <span className="text-2xl sm:text-3xl font-bold text-cafe-cream block mt-1">{stat.value}</span>
                </div>
                <div className={`p-3 bg-cafe-wood border border-cafe-border/50 rounded-xl ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Tab Contents */}
        {activeTab === "orders" ? (
          /* Manage Orders View */
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-cafe-cream">Active Orders Queue</h2>
            
            {orders.length === 0 ? (
              <div className="text-center py-16 bg-cafe-wood/20 border border-cafe-border rounded-2xl">
                <p className="text-zinc-500">No orders placed yet. Add items to your cart and complete checkout.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="glass p-6 rounded-2xl border border-cafe-border/80 flex flex-col justify-between"
                  >
                    <div>
                      {/* Order Header */}
                      <div className="flex justify-between items-start gap-4 border-b border-cafe-border/50 pb-3 mb-4">
                        <div>
                          <span className="text-xs font-bold text-cafe-gold font-mono">{order.id}</span>
                          <span className="text-[10px] text-zinc-500 block">
                            {new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {order.paymentMethod}
                          </span>
                        </div>
                        
                        <div className="flex flex-col items-end gap-1.5">
                          <span className={`text-[10px] font-extrabold border px-2.5 py-1 rounded-md uppercase tracking-wider ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                          <span className="text-[10px] bg-cafe-wood px-2 py-0.5 rounded border border-cafe-border text-zinc-400 capitalize">
                            {order.deliveryOption}
                          </span>
                        </div>
                      </div>

                      {/* Items List */}
                      <div className="space-y-2 mb-4">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex justify-between text-xs text-zinc-300">
                            <span>{item.name} <strong className="text-cafe-amber">x{item.quantity}</strong></span>
                            <span>₹{item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Footer calculations & Action buttons */}
                    <div className="border-t border-cafe-border/30 pt-4 mt-auto">
                      <div className="flex justify-between text-xs text-zinc-400 mb-4">
                        <span>Discount Coupon / Points:</span>
                        <span>-₹{order.discount + order.pointsRedeemed}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[9px] text-zinc-500 uppercase tracking-widest block">Total Revenue</span>
                          <span className="font-extrabold text-cafe-cream">₹{order.total}</span>
                        </div>

                        {order.status !== "Completed" && (
                          <button
                            onClick={() => advanceStatus(order.id, order.status, order.deliveryOption)}
                            className="bg-cafe-wood hover:bg-cafe-amber hover:text-cafe-dark border border-cafe-border text-cafe-cream hover:border-transparent py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer"
                          >
                            <span>Advance Status</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {order.status === "Completed" && (
                          <span className="flex items-center space-x-1 text-xs text-green-400 font-bold bg-green-950/20 border border-green-900/30 px-3 py-1.5 rounded-lg">
                            <Check className="w-3.5 h-3.5" />
                            <span>Fulfilled</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Manage Bookings View */
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-cafe-cream">Table Reservations Log</h2>

            {bookings.length === 0 ? (
              <div className="text-center py-16 bg-cafe-wood/20 border border-cafe-border rounded-2xl">
                <p className="text-zinc-500">No table bookings recorded yet.</p>
              </div>
            ) : (
              <div className="glass rounded-3xl border border-cafe-border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-cafe-wood/80 border-b border-cafe-border text-zinc-400 uppercase tracking-wider font-bold">
                        <th className="py-4 px-6">ID</th>
                        <th className="py-4 px-6">Customer Details</th>
                        <th className="py-4 px-6">Date & Time</th>
                        <th className="py-4 px-6">Guests</th>
                        <th className="py-4 px-6">Assigned Table</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-cafe-border/40 text-zinc-300">
                      {bookings.map((booking) => (
                        <tr key={booking.id} className="hover:bg-cafe-wood/30 transition-colors">
                          <td className="py-4 px-6 font-mono text-cafe-amber font-bold">{booking.id}</td>
                          <td className="py-4 px-6">
                            <div className="space-y-0.5">
                              <span className="font-bold text-cafe-cream block">{booking.name}</span>
                              <span className="text-[10px] text-zinc-500 flex items-center space-x-1">
                                <Phone className="w-3 h-3 text-zinc-500" />
                                <span>{booking.contact}</span>
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <div className="space-y-0.5">
                              <span className="font-semibold text-cafe-cream block">{booking.date}</span>
                              <span className="text-[10px] text-zinc-500 flex items-center space-x-1">
                                <Clock className="w-3 h-3 text-zinc-500" />
                                <span>{booking.time}</span>
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-6 font-bold text-cafe-cream">
                            {booking.guests} Guests
                          </td>
                          <td className="py-4 px-6 font-bold text-cafe-gold">
                            Table #{booking.tableNumber}
                            <span className="text-[10px] text-zinc-500 block font-normal">
                              {booking.tableName || "Custom"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default Admin;
