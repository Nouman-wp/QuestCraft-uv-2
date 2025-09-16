import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Wallet, Sun, Moon, Gamepad2 } from 'lucide-react';
import { useWallet } from '@/hooks/useWallet';
import { useTheme } from '@/hooks/useTheme';
import { NAV_ITEMS } from '@/utils/constants';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { connectWallet, disconnectWallet, isConnected, account, formatAddress, isConnecting } = useWallet();
  const { toggleTheme, isDark } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'glass-dark shadow-2xl' 
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <Gamepad2 className="h-8 w-8 text-red-500" />
            <span className="text-2xl font-bold text-gradient">
              QuestVerse
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <motion.button
                key={item.name}
                onClick={() => handleSmoothScroll(item.href)}
                className="text-gray-300 hover:text-white transition-colors duration-200 font-medium"
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                {item.name}
              </motion.button>
            ))}
          </div>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              className="p-2 rounded-lg glass hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </motion.button>

            {/* Wallet Connect Button */}
            <motion.button
              onClick={isConnected ? disconnectWallet : connectWallet}
              disabled={isConnecting}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
                isConnected
                  ? 'bg-red-600 hover:bg-red-700 text-white border border-red-500'
                  : 'btn-primary'
              } ${isConnecting ? 'opacity-50 cursor-not-allowed' : ''}`}
              whileHover={{ scale: isConnecting ? 1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="flex items-center space-x-2">
                <Wallet className="h-4 w-4" />
                <span>
                  {isConnecting 
                    ? 'Connecting...' 
                    : isConnected 
                      ? formatAddress(account)
                      : 'Connect Wallet'
                  }
                </span>
              </div>
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg glass hover:bg-white/10 transition-colors"
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle mobile menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile menu */}
        <motion.div
          className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'}`}
          initial={{ opacity: 0, height: 0 }}
          animate={{ 
            opacity: isMenuOpen ? 1 : 0, 
            height: isMenuOpen ? 'auto' : 0 
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 glass-dark rounded-lg mt-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.name}
                onClick={() => handleSmoothScroll(item.href)}
                className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white transition-colors duration-200"
              >
                {item.name}
              </button>
            ))}
            
            <div className="flex items-center justify-between px-3 py-2 border-t border-gray-700 mt-4">
              <motion.button
                onClick={toggleTheme}
                className="p-2 rounded-lg glass hover:bg-white/10 transition-colors"
                whileTap={{ scale: 0.95 }}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </motion.button>
              
              <motion.button
                onClick={isConnected ? disconnectWallet : connectWallet}
                disabled={isConnecting}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                  isConnected
                    ? 'bg-red-600 hover:bg-red-700 text-white border border-red-500'
                    : 'btn-primary'
                } ${isConnecting ? 'opacity-50 cursor-not-allowed' : ''}`}
                whileTap={{ scale: 0.95 }}
              >
                <div className="flex items-center space-x-2">
                  <Wallet className="h-4 w-4" />
                  <span className="text-sm">
                    {isConnecting 
                      ? 'Connecting...' 
                      : isConnected 
                        ? formatAddress(account)
                        : 'Connect'
                    }
                  </span>
                </div>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;

