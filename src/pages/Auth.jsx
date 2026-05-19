import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Mail, Lock, User, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Auth = () => {
  const { login, signup, user } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  // Determine redirect page (e.g. redirect back to cart if they came from cart)
  const from = location.state?.from?.pathname || "/menu";

  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // If already logged in, redirect
  React.useEffect(() => {
    if (user && user.isLoggedIn) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      login(email, password, name);
    } else {
      signup(name, email, password);
    }
    navigate(from, { replace: true });
  };

  return (
    <div className="py-16 bg-cafe-dark min-h-screen flex items-center justify-center relative px-4">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cafe-amber/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass p-8 rounded-3xl border border-cafe-border/80 shadow-2xl relative z-10"
      >
        {/* Header Tabs */}
        <div className="flex border-b border-cafe-border/50 pb-6 mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 text-center font-bold text-lg pb-2.5 transition-all ${
              isLogin
                ? "text-cafe-amber border-b-2 border-cafe-amber"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 text-center font-bold text-lg pb-2.5 transition-all ${
              !isLogin
                ? "text-cafe-amber border-b-2 border-cafe-amber"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Introduction */}
        <div className="text-center mb-8">
          <div className="inline-flex p-2.5 bg-cafe-amber/10 text-cafe-amber rounded-xl mb-3">
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold text-cafe-cream">
            {isLogin ? "Welcome Back" : "Join AromaHour Loyalty"}
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            {isLogin 
              ? "Access your ordering history and loyalty points" 
              : "Sign up to instantly receive 100 bonus loyalty points!"}
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Name Field (Sign Up Only) */}
          {!isLogin && (
            <div>
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-1.5">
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
                  className="w-full bg-cafe-dark border border-cafe-border text-cafe-cream pl-10 pr-4 py-3 rounded-xl text-xs focus:outline-none focus:border-cafe-amber transition-colors"
                />
              </div>
            </div>
          )}

          {/* Email Field */}
          <div>
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-cafe-dark border border-cafe-border text-cafe-cream pl-10 pr-4 py-3 rounded-xl text-xs focus:outline-none focus:border-cafe-amber transition-colors"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-cafe-dark border border-cafe-border text-cafe-cream pl-10 pr-4 py-3 rounded-xl text-xs focus:outline-none focus:border-cafe-amber transition-colors"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cafe-amber to-cafe-gold text-cafe-dark hover:brightness-110 py-3.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-all shadow-lg shadow-cafe-amber/10 mt-6 cursor-pointer"
          >
            <span>{isLogin ? "Sign In to Account" : "Register Membership"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Demo credentials notice */}
        <div className="mt-8 border-t border-cafe-border/50 pt-4 text-[10px] text-zinc-500 leading-normal text-center">
          💡 This is a project demo. Typing any credential will log you in and mock your profiles with starter data.
        </div>

      </motion.div>
    </div>
  );
};

export default Auth;
