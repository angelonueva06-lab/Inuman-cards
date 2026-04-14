/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { RefreshCw, Info, Beer, Trophy, AlertCircle, ChevronRight, ChevronLeft } from "lucide-react";
import { CARDS, CATEGORY_COLORS, Card as CardType } from "../constants";

export default function GameView() {
  const [drawnCards, setDrawnCards] = useState<CardType[]>([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [showRules, setShowRules] = useState(false);

  const currentCard = currentIndex >= 0 ? drawnCards[currentIndex] : null;

  const drawCard = () => {
    // Filter out cards already drawn if we want to avoid repeats until all are drawn
    const availableCards = CARDS.filter(c => !drawnCards.some(dc => dc.id === c.id));
    
    let nextCard: CardType;
    if (availableCards.length === 0) {
      // Reset if all cards drawn
      nextCard = CARDS[Math.floor(Math.random() * CARDS.length)];
      setDrawnCards([nextCard]);
      setCurrentIndex(0);
    } else {
      nextCard = availableCards[Math.floor(Math.random() * availableCards.length)];
      const newDrawn = [...drawnCards, nextCard];
      setDrawnCards(newDrawn);
      setCurrentIndex(newDrawn.length - 1);
    }
  };

  const goBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const goForward = () => {
    if (currentIndex < drawnCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col relative overflow-hidden">
      {/* Header */}
      <header className="p-6 flex items-center justify-between border-b border-white/5 backdrop-blur-md sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.4)]">
            <Beer className="text-black w-6 h-6" />
          </div>
          <h1 className="text-xl font-black tracking-tighter italic uppercase">
            Inuman <span className="text-orange-500">Cards</span>
          </h1>
        </div>
        <button 
          onClick={() => setShowRules(true)}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <Info className="w-6 h-6 text-zinc-400" />
        </button>
      </header>

      {/* Main Game Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 relative">
        <AnimatePresence mode="wait">
          {currentCard ? (
            <motion.div
              key={currentCard.id}
              initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 1.1, rotateY: -90 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="w-full max-w-sm aspect-[3/4] relative group"
            >
              {/* Card Body */}
              <div className={`absolute inset-0 bg-gradient-to-br ${CATEGORY_COLORS[currentCard.category]} rounded-[2.5rem] p-1 shadow-2xl`}>
                <div className="w-full h-full bg-zinc-900 rounded-[2.3rem] p-8 flex flex-col items-center text-center relative overflow-hidden">
                  {/* Category Badge */}
                  <div className={`px-4 py-1.5 rounded-full bg-gradient-to-r ${CATEGORY_COLORS[currentCard.category]} text-black text-[10px] font-black uppercase tracking-widest mb-8`}>
                    {currentCard.category}
                  </div>

                  {/* Card Content */}
                  <div className="flex-1 flex flex-col items-center justify-center gap-6">
                    <h2 className="text-4xl font-black tracking-tighter uppercase italic leading-none">
                      {currentCard.title}
                    </h2>
                    <p className="text-xl text-zinc-300 font-medium leading-relaxed">
                      {currentCard.description}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-8 flex items-center gap-2 text-zinc-500 text-[10px] font-bold tracking-widest uppercase">
                    <span>Card #{currentCard.id}</span>
                    <span className="w-1 h-1 bg-zinc-700 rounded-full" />
                    <span>Inuman Challenge</span>
                  </div>

                  {/* Decorative Elements */}
                  <div className={`absolute -bottom-12 -right-12 w-32 h-32 bg-gradient-to-br ${CATEGORY_COLORS[currentCard.category]} opacity-20 blur-3xl rounded-full`} />
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-8"
            >
              <div className="w-32 h-32 bg-zinc-900 border border-white/10 rounded-full flex items-center justify-center mx-auto relative">
                <div className="absolute inset-0 bg-orange-500/20 blur-2xl rounded-full animate-pulse" />
                <Beer className="w-16 h-16 text-orange-500 relative z-10" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-bold">Ready to drink?</h2>
                <p className="text-zinc-500">Tap the button below to draw your first challenge.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls */}
        <div className="mt-12 w-full max-w-sm flex flex-col gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={drawCard}
            className="w-full bg-white text-black font-black py-5 rounded-2xl flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
          >
            <RefreshCw className="w-6 h-6" />
            <span className="text-lg uppercase tracking-tighter">Draw a Card</span>
          </motion.button>

          <div className="flex items-center justify-between gap-4">
            <button
              onClick={goBack}
              disabled={currentIndex <= 0}
              className="flex-1 bg-zinc-900 border border-white/5 py-4 rounded-2xl flex items-center justify-center disabled:opacity-30 transition-opacity"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="px-6 text-sm font-mono text-zinc-500">
              {currentIndex >= 0 ? `${currentIndex + 1} / ${drawnCards.length}` : "0 / 0"}
            </div>
            <button
              onClick={goForward}
              disabled={currentIndex >= drawnCards.length - 1}
              className="flex-1 bg-zinc-900 border border-white/5 py-4 rounded-2xl flex items-center justify-center disabled:opacity-30 transition-opacity"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-8 text-center border-t border-white/5 text-zinc-600 text-xs tracking-widest uppercase">
        <p>© 2026 Inuman Challenge Cards</p>
        <p className="mt-1">Made with ❤️ by <span className="text-zinc-400">KaiT</span></p>
      </footer>

      {/* Rules Modal */}
      <AnimatePresence>
        {showRules && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl p-6 overflow-y-auto"
          >
            <div className="max-w-2xl mx-auto py-12">
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-4xl font-black italic uppercase tracking-tighter">Game <span className="text-orange-500">Rules</span></h2>
                <button 
                  onClick={() => setShowRules(false)}
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
                >
                  <RefreshCw className="w-6 h-6 rotate-45" />
                </button>
              </div>

              <div className="grid gap-8">
                <section className="space-y-4">
                  <div className="flex items-center gap-3 text-orange-500">
                    <Trophy className="w-6 h-6" />
                    <h3 className="text-xl font-bold uppercase italic">How to Play</h3>
                  </div>
                  <ul className="space-y-3 text-zinc-400">
                    <li className="flex gap-3">
                      <span className="text-white font-bold">01.</span>
                      Draw a card and read it aloud.
                    </li>
                    <li className="flex gap-3">
                      <span className="text-white font-bold">02.</span>
                      Perform the challenge or answer the question.
                    </li>
                    <li className="flex gap-3">
                      <span className="text-white font-bold">03.</span>
                      If you refuse or fail, take a shot! 🍻
                    </li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <div className="flex items-center gap-3 text-red-500">
                    <AlertCircle className="w-6 h-6" />
                    <h3 className="text-xl font-bold uppercase italic">Basic Rules</h3>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { title: "Respect Boundaries", desc: "No forcing. If someone says no, they just drink." },
                      { title: "Be Honest", desc: "Truth cards are only fun if they're real." },
                      { title: "No Killjoy", desc: "Keep the energy up and have fun!" },
                      { title: "Keep it Moving", desc: "5-10 seconds to decide or drink." }
                    ].map((rule, i) => (
                      <div key={i} className="bg-zinc-900/50 p-4 rounded-2xl border border-white/5">
                        <h4 className="text-white font-bold mb-1">{rule.title}</h4>
                        <p className="text-sm text-zinc-500">{rule.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-4">
                  <div className="flex items-center gap-3 text-yellow-500">
                    <Beer className="w-6 h-6" />
                    <h3 className="text-xl font-bold uppercase italic">Pro Tips</h3>
                  </div>
                  <ul className="space-y-2 text-zinc-400 text-sm italic">
                    <li>• Mix funny and deep cards for balance.</li>
                    <li>• Know your limits—drink responsibly.</li>
                    <li>• It's just a game, don't take it too seriously!</li>
                  </ul>
                </section>
              </div>

              <button
                onClick={() => setShowRules(false)}
                className="mt-12 w-full bg-orange-500 text-black font-black py-4 rounded-2xl uppercase tracking-widest"
              >
                Got it, Let's Play!
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Background */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(24,24,27,1)_0%,rgba(0,0,0,1)_100%)]" />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-500/5 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}
