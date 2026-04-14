/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, EyeOff, Lock, AlertCircle } from "lucide-react";
import { PASSWORD } from "../constants";

interface PasswordGateProps {
  onSuccess: () => void;
}

export default function PasswordGate({ onSuccess }: PasswordGateProps) {
  const [input, setInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input === PASSWORD) {
      onSuccess();
    } else {
      setError(true);
      // Keep error visible for a bit longer to read the message
      setTimeout(() => setError(false), 4000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-6 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-600/20 blur-[100px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600/20 blur-[100px] rounded-full animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-zinc-900/50 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-orange-500/20 border border-orange-500/50 rounded-2xl flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-orange-500" />
          </div>
          <h2 className="text-2xl font-bold text-white text-center">Access Restricted</h2>
          <p className="text-zinc-400 text-center mt-2">Enter the password to access the cards</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter password..."
                className={`w-full bg-black/50 border ${error ? 'border-red-500' : 'border-white/10'} focus:border-orange-500 outline-none rounded-xl px-4 py-4 text-white placeholder:text-zinc-600 transition-all`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-start gap-2 text-red-500 text-xs bg-red-500/10 p-3 rounded-lg border border-red-500/20"
                >
                  <AlertCircle size={14} className="mt-0.5 shrink-0" />
                  <p>Incorrect password, please coordinate to our official tiktok account. <span className="font-bold">@k.1ttt6</span></p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-black font-bold py-4 rounded-xl transition-colors shadow-[0_0_20px_rgba(249,115,22,0.3)]"
          >
            UNLOCK CARDS
          </motion.button>
        </form>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-[10px] text-zinc-600 uppercase tracking-[0.2em]">Inuman Challenge Cards v1.0</p>
        </div>
      </motion.div>
    </div>
  );
}
