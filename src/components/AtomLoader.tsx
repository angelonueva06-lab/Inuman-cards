/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function AtomLoader() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-hidden">
      <div className="relative w-48 h-48">
        {/* Nucleus */}
        <motion.div 
          className="absolute inset-0 m-auto w-6 h-6 bg-orange-500 rounded-full shadow-[0_0_20px_rgba(249,115,22,0.8)]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Orbit 1 */}
        <motion.div
          className="absolute inset-0 border-2 border-orange-500/30 rounded-full"
          style={{ rotateX: "70deg", rotateY: "30deg" }}
          animate={{ rotateZ: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-orange-400 rounded-full shadow-[0_0_10px_rgba(251,146,60,0.8)]" />
        </motion.div>

        {/* Orbit 2 */}
        <motion.div
          className="absolute inset-0 border-2 border-red-500/30 rounded-full"
          style={{ rotateX: "70deg", rotateY: "-30deg" }}
          animate={{ rotateZ: -360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-red-400 rounded-full shadow-[0_0_10px_rgba(248,113,113,0.8)]" />
        </motion.div>

        {/* Orbit 3 */}
        <motion.div
          className="absolute inset-0 border-2 border-yellow-500/30 rounded-full"
          style={{ rotateX: "0deg", rotateY: "70deg" }}
          animate={{ rotateZ: 360 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-12 text-center"
      >
        <h1 className="text-3xl font-bold tracking-tighter text-white uppercase italic">
          Inuman <span className="text-orange-500">Challenge</span>
        </h1>
        <p className="text-gray-500 text-sm mt-2 tracking-widest uppercase">Preparing the cards...</p>
      </motion.div>

      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-orange-500/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-red-500/10 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}
