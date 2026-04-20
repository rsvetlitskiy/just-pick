'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shuffle, RotateCcw, Sparkles } from 'lucide-react';

export default function Roulette() {
  const [items, setItems] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('just-pick-items');
      return saved ? JSON.parse(saved) : 'Pizza\nSushi\nBurgers\nTacos\nThai\nIndian';
    }
    return 'Pizza\nSushi\nBurgers\nTacos\nThai\nIndian';
  });

  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Сохраняем в localStorage
  useEffect(() => {
    localStorage.setItem('just-pick-items', JSON.stringify(items));
  }, [items]);

  const itemList = items.split('\n').filter((item: string) => item.trim() !== '');

  const handlePick = () => {
    if (itemList.length === 0) return;
    setIsSpinning(true);
    setSelectedItem(null);

    let index = 0;
    let speed = 50;
    let slowdown = false;

    const spin = () => {
      setCurrentIndex(index);
      index = (index + 1) % itemList.length;

      // Замедляем после 20 итераций
      if (index > 20 && !slowdown) {
        slowdown = true;
      }

      if (slowdown) {
        speed *= 1.15; // Увеличиваем задержку
      }

      if (speed > 500) {
        // Останавливаемся
        const finalIndex = Math.floor(Math.random() * itemList.length);
        setSelectedItem(itemList[finalIndex]);
        setCurrentIndex(finalIndex);
        setIsSpinning(false);
      } else {
        setTimeout(spin, speed);
      }
    };

    spin();
  };

  const handleReset = () => {
    setSelectedItem(null);
    setIsSpinning(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-blue-500" />
          Just Pick
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Can't decide? Let chance decide for you.
        </p>
      </div>

      <div className="space-y-6">
        {/* Input Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Enter your options (one per line):
          </label>
          <textarea
            value={items}
            onChange={(e) => setItems(e.target.value)}
            disabled={isSpinning}
            placeholder="Pizza&#10;Sushi&#10;Burgers&#10;..."
            className="w-full h-40 px-4 py-3 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          />
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {itemList.length} {itemList.length === 1 ? 'option' : 'options'}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handlePick}
            disabled={isSpinning || itemList.length === 0}
            className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-4 px-8 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            <Shuffle className="w-5 h-5" />
            {isSpinning ? 'Spinning...' : 'Pick One'}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleReset}
            disabled={isSpinning}
            className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-4 px-8 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </motion.button>
        </div>

        {/* Result Display */}
        <AnimatePresence mode="wait">
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 shadow-xl text-center"
            >
              <p className="text-blue-100 dark:text-blue-200 text-sm font-medium uppercase tracking-wider mb-3">
                The winner is:
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                {selectedItem}
              </h2>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Spinning Animation */}
        {isSpinning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700 text-center"
          >
            <motion.p
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white"
            >
              {itemList[currentIndex]}
            </motion.p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
