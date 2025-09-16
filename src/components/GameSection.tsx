import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { GameData } from '@/types';
import { THEME_COLORS } from '@/utils/constants';
import { fadeInLeft, fadeInRight, staggerContainer } from '@/utils/animations';

interface GameSectionProps extends GameData {}

const GameSection: React.FC<GameSectionProps> = ({ 
  title, 
  description, 
  backgroundImage, 
  characterImage, 
  characterPosition = 'right',
  theme = 'minecraft',
  index = 0 
}) => {
  const { ref, isInView } = useScrollAnimation(0.3);
  const currentTheme = THEME_COLORS[theme];

  const textVariants = characterPosition === 'right' ? fadeInLeft : fadeInRight;
  
  // Enhanced character animation variants
  const enhancedCharacterVariants = {
    hidden: { 
      opacity: 0, 
      x: characterPosition === 'right' ? 100 : -100,
      y: 50,
      scale: 0.8
    },
    visible: { 
      opacity: 1, 
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.3
      }
    }
  };

  return (
    <section 
      ref={ref}
      className="min-h-screen relative overflow-hidden flex items-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.5)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
      id={index === 0 ? 'games' : undefined}
    >
      {/* Animated background overlay */}
      <motion.div 
        className={`absolute inset-0 ${currentTheme.bg}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 1 }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-2 h-2 ${currentTheme.accent} rounded-full`}
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 20}%`,
            }}
            animate={{
              y: [-20, -40, -20],
              opacity: [0.3, 0.8, 0.3],
              scale: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.5
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
            characterPosition === 'left' ? 'lg:grid-flow-col-dense' : ''
          }`}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Text Content */}
          <motion.div 
            className={`space-y-6 ${
              characterPosition === 'left' ? 'lg:col-start-2' : ''
            }`}
            variants={textVariants}
          >
            <motion.h2 
              className="text-5xl lg:text-7xl font-bold text-white leading-tight text-shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {title}
            </motion.h2>
            
            <motion.div 
              className={`w-24 h-1 bg-gradient-to-r ${currentTheme.primary} rounded-full`}
              initial={{ width: 0 }}
              animate={isInView ? { width: 96 } : { width: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />
            
            <motion.p 
              className="text-xl text-gray-300 leading-relaxed max-w-lg text-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {description}
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.button 
                className={`px-8 py-4 bg-gradient-to-r ${currentTheme.primary} text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300`}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                Play Now
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Character Image - Enhanced with bottom positioning */}
          <motion.div 
            className={`relative flex items-end justify-center ${
              characterPosition === 'left' ? 'lg:col-start-1' : ''
            }`}
            variants={enhancedCharacterVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.div
              className="relative character-3d mb-0"
              whileHover={{ 
                scale: 1.08,
                rotateY: characterPosition === 'right' ? 15 : -15,
                rotateX: 5,
                y: -10
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{ perspective: '1000px' }}
            >
              {/* Character container with bottom alignment */}
              <div className="relative h-96 lg:h-[500px] flex items-end">
                <img 
                  src={characterImage}
                  alt={`${theme} character`}
                  className="w-full max-w-xs lg:max-w-sm h-auto object-contain object-bottom"
                  style={{ maxHeight: '100%' }}
                  onError={(e) => {
                    console.error(`Failed to load image: ${characterImage}`);
                    e.currentTarget.src = '/api/placeholder/400/600';
                  }}
                />
              </div>
              
              {/* Enhanced character glow effect */}
              <motion.div 
                className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-gradient-to-r ${currentTheme.primary} rounded-full blur-2xl opacity-30 -z-10`}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.2, 0.4, 0.2]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* Floating particles around character */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`absolute w-1 h-1 ${currentTheme.accent.replace('text-', 'bg-')} rounded-full`}
                  style={{
                    left: `${20 + i * 20}%`,
                    top: `${30 + (i % 2) * 30}%`,
                  }}
                  animate={{
                    y: [-10, -20, -10],
                    opacity: [0.4, 0.8, 0.4],
                    scale: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 2 + i * 0.3,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator (only on first section) */}
      {index === 0 && (
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center space-y-2 text-white/70"
          >
            <span className="text-sm text-shadow">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <motion.div 
                className="w-1 h-3 bg-white/70 rounded-full mt-2"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default GameSection;

