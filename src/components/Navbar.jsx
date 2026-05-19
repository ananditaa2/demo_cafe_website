import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Coffee, ShoppingBag, User, Ticket, Calendar, LogOut, Menu, X, Award, Settings } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { user, cart, logout } = useApp();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: "Home", path: "/", icon: Coffee },
    { name: "Menu", path: "/menu", icon: Coffee },
    { name: "Book Table", path: "/bookings", icon: Calendar },
    { name: "Coupons", path: "/coupons", icon: Ticket },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-cafe-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="p-2 bg-cafe-amber/10 rounded-xl border border-cafe-amber/30 text-cafe-amber group-hover:bg-cafe-amber/20"
            >
              <Coffee className="w-6 h-6" />
            </motion.div>
            <span className="text-xl sm:text-2xl font-bold tracking-tight bg-gradient-to-r from-cafe-cream via-cafe-amber to-cafe-gold bg-clip-text text-transparent">
              AromaHour
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive(link.path)
                      ? "bg-cafe-amber/10 text-cafe-amber border border-cafe-amber/20"
                      : "text-zinc-400 hover:text-cafe-cream hover:bg-cafe-border/50"
                  }`}
                >
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* User Info / Cart Section */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Loyalty points display */}
            {user && (
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center space-x-1 bg-cafe-espresso/30 border border-cafe-gold/20 text-cafe-gold px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-inner shadow-cafe-gold/5"
              >
                <Award className="w-3.5 h-3.5 text-cafe-amber animate-pulse" />
                <span>{user.loyaltyPoints} Points</span>
              </motion.div>
            )}

            {/* Shopping Cart Icon */}
            <Link to="/cart" className="relative p-2.5 rounded-xl border border-cafe-border hover:border-cafe-gold/40 text-zinc-300 hover:text-cafe-cream transition-all group">
              <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-cafe-amber to-cafe-gold text-cafe-dark text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* User Profile / Admin Link / Auth */}
            {user ? (
              <div className="flex items-center space-x-3 pl-2 border-l border-cafe-border">
                <Link to="/admin" className="p-2.5 text-zinc-400 hover:text-cafe-cream hover:bg-cafe-border/50 rounded-xl transition-all" title="Admin Dashboard">
                  <Settings className="w-5 h-5" />
                </Link>
                <div className="flex flex-col text-right">
                  <span className="text-sm font-semibold text-cafe-cream">{user.name}</span>
                  <span className="text-[10px] text-zinc-400">Coffee Lover</span>
                </div>
                <button
                  onClick={logout}
                  className="p-2.5 text-red-400/80 hover:text-red-400 hover:bg-red-950/20 rounded-xl transition-all"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="bg-gradient-to-r from-cafe-amber to-cafe-gold text-cafe-dark hover:brightness-110 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-cafe-amber/10 transition-all"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Buttons (Hamburger + Cart) */}
          <div className="flex md:hidden items-center space-x-3">
            {/* Loyalty points (Mobile) */}
            {user && (
              <div className="flex items-center space-x-0.5 bg-cafe-espresso/20 border border-cafe-gold/20 text-cafe-gold px-2.5 py-1 rounded-full text-[11px] font-semibold">
                <Award className="w-3 h-3 text-cafe-amber" />
                <span>{user.loyaltyPoints}p</span>
              </div>
            )}

            {/* Cart (Mobile) */}
            <Link to="/cart" className="relative p-2 rounded-lg border border-cafe-border text-zinc-300">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-cafe-amber text-cafe-dark text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-cafe-border text-zinc-300 hover:text-cafe-cream"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-cafe-border overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg text-base font-medium ${
                    isActive(link.path)
                      ? "bg-cafe-amber/15 text-cafe-amber"
                      : "text-zinc-300 hover:text-cafe-cream hover:bg-cafe-border/30"
                  }`}
                >
                  <span>{link.name}</span>
                </Link>
              ))}

              <div className="pt-4 border-t border-cafe-border/50 space-y-3">
                {user ? (
                  <>
                    <div className="px-4 py-1.5 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-cafe-cream">{user.name}</span>
                        <span className="text-xs text-zinc-400">{user.email}</span>
                      </div>
                      <Link
                        to="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="p-2 bg-cafe-border/50 text-zinc-300 hover:text-cafe-cream rounded-lg"
                      >
                        <Settings className="w-4 h-4" />
                      </Link>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-lg border border-red-900/30 text-red-400 bg-red-950/10 hover:bg-red-950/20"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <Link
                    to="/auth"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full block text-center bg-gradient-to-r from-cafe-amber to-cafe-gold text-cafe-dark py-2.5 rounded-lg font-semibold"
                  >
                    Login / Signup
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
