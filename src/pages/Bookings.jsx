import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Calendar, Clock, Users, User, Phone, CheckCircle, Sparkles, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Bookings = () => {
  const { addBooking } = useApp();

  // Form states
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  
  // Selected table on map
  const [selectedTable, setSelectedTable] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Time Slots
  const timeSlots = [
    "09:00 AM", "11:00 AM", "01:00 PM", 
    "03:00 PM", "05:00 PM", "07:00 PM", "09:00 PM"
  ];

  // Visual Tables Mockup Data
  const tables = [
    { id: 1, name: "Table 1", seats: 2, type: "Window View", occupied: false },
    { id: 2, name: "Table 2", seats: 4, type: "Cozy Corner", occupied: false },
    { id: 3, name: "Table 3", seats: 2, type: "Espresso Bar Side", occupied: true },
    { id: 4, name: "Table 4", seats: 6, type: "Family Lounge", occupied: false },
    { id: 5, name: "Table 5", seats: 4, type: "Garden Patio", occupied: false },
    { id: 6, name: "Table 6", seats: 2, type: "Window View", occupied: false },
    { id: 7, name: "Table 7", seats: 8, type: "Conference Box", occupied: false },
    { id: 8, name: "Table 8", seats: 4, type: "Cozy Corner", occupied: true }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !time || !name || !contact || !selectedTable) {
      alert("Please fill out all fields and select an available table on the map.");
      return;
    }

    const booking = addBooking(date, time, guests, name, contact);
    // Overwrite the random table with the user-selected table
    booking.tableNumber = selectedTable.id;
    booking.tableName = selectedTable.name;
    booking.tableType = selectedTable.type;

    setConfirmedBooking(booking);
  };

  const handleReset = () => {
    setDate("");
    setTime("");
    setGuests(2);
    setName("");
    setContact("");
    setSelectedTable(null);
    setConfirmedBooking(null);
  };

  return (
    <div className="py-12 bg-cafe-dark min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-cafe-amber">Table Reservations</span>
          <h1 className="text-4xl font-bold text-cafe-cream mt-2 mb-4">Book a Table</h1>
          <p className="text-zinc-400">
            Secure the best spot for your date, work session, or family dinner. Instant digital confirmation.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {confirmedBooking ? (
            /* Booking Confirmation Card */
            <motion.div
              key="confirmation"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-w-md mx-auto glass p-8 rounded-3xl border border-cafe-gold text-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-cafe-gold/5 rounded-full blur-xl" />
              <CheckCircle className="w-16 h-16 text-cafe-gold mx-auto mb-4 animate-bounce" />
              
              <h2 className="text-2xl font-bold text-cafe-cream mb-1">Reservation Confirmed!</h2>
              <p className="text-xs text-zinc-500 mb-6">Booking ID: {confirmedBooking.id}</p>

              {/* Ticket details */}
              <div className="bg-cafe-wood/60 border border-cafe-border p-5 rounded-2xl text-left space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-zinc-500 block uppercase tracking-wider mb-0.5">Guest Name</span>
                    <span className="font-bold text-cafe-cream truncate block">{confirmedBooking.name}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block uppercase tracking-wider mb-0.5">Contact</span>
                    <span className="font-bold text-cafe-cream truncate block">{confirmedBooking.contact}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block uppercase tracking-wider mb-0.5">Date</span>
                    <span className="font-bold text-cafe-cream block">{confirmedBooking.date}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block uppercase tracking-wider mb-0.5">Time Slot</span>
                    <span className="font-bold text-cafe-cream block">{confirmedBooking.time}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block uppercase tracking-wider mb-0.5">Seats Booked</span>
                    <span className="font-bold text-cafe-cream block">{confirmedBooking.guests} Guests</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block uppercase tracking-wider mb-0.5">Table Number</span>
                    <span className="font-bold text-cafe-gold block font-mono">
                      #{confirmedBooking.tableNumber} ({confirmedBooking.tableName})
                    </span>
                  </div>
                </div>
                <div className="border-t border-cafe-border/50 pt-3 text-[10px] text-zinc-500 text-center">
                  Please show this digital slip on arrival. Table will be held for 15 minutes.
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-center space-x-1.5 bg-cafe-espresso/20 border border-cafe-gold/10 p-2.5 rounded-xl text-xs font-semibold text-cafe-gold">
                  <Award className="w-4 h-4 text-cafe-amber" />
                  <span>You earned 50 Booking Loyalty Points!</span>
                </div>
                <button
                  onClick={handleReset}
                  className="w-full bg-cafe-wood hover:bg-cafe-border border border-cafe-border text-cafe-cream py-3 rounded-xl font-bold text-sm transition-all cursor-pointer"
                >
                  Book Another Table
                </button>
              </div>
            </motion.div>
          ) : (
            /* Booking Form & Interactive Floor Map */
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start"
            >
              {/* Form Inputs (3 Columns) */}
              <form onSubmit={handleSubmit} className="lg:col-span-3 glass p-6 sm:p-8 rounded-3xl border border-cafe-border space-y-6">
                <div className="flex items-center space-x-2 border-b border-cafe-border/50 pb-4 mb-4">
                  <Sparkles className="w-5 h-5 text-cafe-amber" />
                  <h3 className="font-bold text-base uppercase tracking-wider text-cafe-cream">Reservation Details</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-cafe-dark border border-cafe-border text-cafe-cream pl-10 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:border-cafe-amber"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 99999 99999"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className="w-full bg-cafe-dark border border-cafe-border text-cafe-cream pl-10 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:border-cafe-amber"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Date */}
                  <div>
                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                      Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split("T")[0]}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-cafe-dark border border-cafe-border text-cafe-cream pl-10 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:border-cafe-amber"
                      />
                    </div>
                  </div>

                  {/* Guests Slider */}
                  <div>
                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2 flex justify-between">
                      <span>Guests Count</span>
                      <span className="text-cafe-amber font-bold">{guests} People</span>
                    </label>
                    <div className="flex items-center space-x-3 bg-cafe-dark border border-cafe-border px-4 py-3 rounded-xl">
                      <Users className="w-4 h-4 text-zinc-500 shrink-0" />
                      <input
                        type="range"
                        min="1"
                        max="8"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full h-1.5 bg-cafe-wood rounded-lg appearance-none cursor-pointer accent-cafe-amber"
                      />
                    </div>
                  </div>
                </div>

                {/* Time Slots chips */}
                <div>
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-3">
                    Select Time Slot
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                          time === slot
                            ? "bg-cafe-amber/20 border-cafe-amber text-cafe-amber shadow-md"
                            : "bg-cafe-dark border-cafe-border text-zinc-400 hover:text-cafe-cream"
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5 inline mr-1" />
                        <span>{slot}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Select Table Helper Notice */}
                {selectedTable ? (
                  <div className="bg-cafe-espresso/20 border border-cafe-gold/30 p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase text-zinc-500 block font-semibold">Selected Table Location</span>
                      <span className="text-sm font-bold text-cafe-cream">
                        {selectedTable.name} ({selectedTable.type})
                      </span>
                    </div>
                    <span className="text-xs font-bold text-cafe-gold">{selectedTable.seats} Seats Max</span>
                  </div>
                ) : (
                  <div className="bg-amber-950/10 border border-amber-900/30 text-amber-500 text-xs p-4 rounded-xl">
                    ⚠️ Please select a highlighting table from the <strong>Visual Cafe Map</strong> on the right to complete booking.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!selectedTable}
                  className="w-full bg-gradient-to-r from-cafe-amber to-cafe-gold text-cafe-dark hover:brightness-110 font-bold py-4 rounded-xl text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  Confirm Table Reservation
                </button>
              </form>

              {/* Cafe Map (2 Columns) */}
              <div className="lg:col-span-2 glass p-6 rounded-3xl border border-cafe-border space-y-6">
                <div className="border-b border-cafe-border/50 pb-3">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-cafe-cream">Cafe Seating Map</h3>
                  <p className="text-[10px] text-zinc-500 mt-1">
                    Select an active table matching your capacity.
                  </p>
                </div>

                {/* Map Grid */}
                <div className="grid grid-cols-2 gap-4 bg-cafe-dark border border-cafe-border p-4 rounded-2xl relative min-h-60">
                  {/* Central Buffet Counter Graphic */}
                  <div className="col-span-2 bg-cafe-wood/80 border border-cafe-border rounded-xl py-3 text-center text-[10px] uppercase font-bold text-zinc-500 tracking-widest pointer-events-none select-none">
                    ☕ BAR / ESPRESSO COUNTER ☕
                  </div>

                  {tables.map((table) => {
                    const isSelected = selectedTable?.id === table.id;
                    const canSeat = table.seats >= guests;

                    return (
                      <button
                        key={table.id}
                        type="button"
                        disabled={table.occupied}
                        onClick={() => setSelectedTable(table)}
                        className={`p-4 rounded-xl border flex flex-col items-center justify-between text-center relative transition-all ${
                          table.occupied
                            ? "bg-red-950/10 border-red-900/20 text-red-500/50 cursor-not-allowed"
                            : isSelected
                            ? "bg-cafe-espresso/40 border-cafe-gold text-cafe-gold shadow-lg"
                            : canSeat
                            ? "bg-cafe-wood hover:bg-cafe-border/50 border-cafe-border text-zinc-300 hover:border-cafe-amber/40"
                            : "bg-cafe-wood/20 border-cafe-border/40 text-zinc-500 hover:border-zinc-400"
                        }`}
                      >
                        <span className="font-bold text-sm block">{table.name}</span>
                        <span className="text-[9px] block text-zinc-500 mt-1">{table.type}</span>
                        <div className="flex items-center space-x-1 mt-2.5">
                          <Users className="w-3 h-3 text-zinc-500" />
                          <span className="text-[10px] font-bold">{table.seats} seats</span>
                        </div>

                        {/* Occupied badge */}
                        {table.occupied && (
                          <span className="absolute top-1 right-2 text-[8px] bg-red-900/20 border border-red-800/40 text-red-400 font-extrabold px-1 rounded-md uppercase">
                            Reserved
                          </span>
                        )}

                        {/* Too small indicator */}
                        {!table.occupied && !canSeat && (
                          <span className="absolute top-1 right-2 text-[8px] bg-amber-900/10 border border-amber-900/30 text-amber-500 font-semibold px-1 rounded-md">
                            Small
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Map Legend */}
                <div className="flex justify-between items-center text-[10px] text-zinc-500 pt-2 border-t border-cafe-border/50">
                  <div className="flex items-center space-x-1">
                    <div className="w-2.5 h-2.5 bg-cafe-wood border border-cafe-border rounded" />
                    <span>Available</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2.5 h-2.5 bg-cafe-espresso/30 border border-cafe-gold rounded" />
                    <span>Selected</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2.5 h-2.5 bg-red-950/10 border border-red-900/20 rounded" />
                    <span>Occupied</span>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default Bookings;
