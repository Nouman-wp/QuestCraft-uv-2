import React from 'react';
import { motion } from 'framer-motion';
import GameSection from '@/components/GameSection';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { GAME_DATA, FEATURES } from '@/utils/constants';
import { fadeInUp, staggerContainer } from '@/utils/animations';

const LandingPage: React.FC = () => {
  const { ref: featuresRef, isInView: featuresInView } = useScrollAnimation(0.2);
  const { ref: ctaRef, isInView: ctaInView } = useScrollAnimation(0.3);

  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <motion.section 
        className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            onError={(e) => {
              console.warn('Video failed to load, falling back to gradient background');
              e.currentTarget.style.display = 'none';
            }}
          >
            <source src="/backgrounds/bg_vid1.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        {/* Fallback animated background */}
        <motion.div 
          className="absolute inset-0 animated-bg z-0"
          style={{
            background: "linear-gradient(-45deg, #1f2937, #374151, #1f2937, #374151)",
            opacity: 0.6
          }}
        />

        {/* Hero particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20">
          <motion.h1 
            className="text-6xl lg:text-8xl font-bold mb-8 text-gradient"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            QuestVerse
          </motion.h1>
          
          <motion.p 
            className="text-2xl lg:text-3xl mb-8 text-gray-200 max-w-4xl mx-auto leading-relaxed text-shadow"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Play to Earn AVAX Rewards on Avalanche Blockchain
          </motion.p>
          
          <motion.p 
            className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto text-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            The ultimate cross-game platform powered by Avalanche blockchain. 
            Complete quests, earn AVAX rewards, and collect exclusive NFTs across your favorite games.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <motion.button 
              className="btn-primary text-xl px-12 py-4 hover-glow"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 25px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Journey
            </motion.button>
            
            <motion.button 
              className="btn-secondary text-xl px-12 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Watch Demo
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* Game Sections */}
      {GAME_DATA.map((game, index) => (
        <GameSection 
          key={index}
          {...game}
        />
      ))}

      {/* Features Section */}
      <section 
        ref={featuresRef}
        className="py-20 bg-gradient-to-b from-gray-900 via-black to-gray-900 relative" 
        id="features"
      >
        {/* Subtle red accents */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-900/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            variants={fadeInUp}
            initial="hidden"
            animate={featuresInView ? "visible" : "hidden"}
          >
            <h2 className="text-5xl font-bold mb-6 text-gradient">
              Revolutionary Features
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Experience the future of gaming with blockchain-powered rewards and AI-generated content
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            animate={featuresInView ? "visible" : "hidden"}
          >
            {FEATURES.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="card hover-lift hover-glow"
                  variants={fadeInUp}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
                  }}
                >
                  <div className="text-red-500 mb-4">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-red-900/20 via-black to-red-900/20 relative" id="rewards">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-6 text-gradient">
              Join the Revolution
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Thousands of gamers are already earning real rewards
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "10K+", label: "Active Players" },
              { number: "50K+", label: "Quests Completed" },
              { number: "25K+", label: "NFTs Minted" },
              { number: "$100K+", label: "Rewards Distributed" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center card hover-lift"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <motion.h3 
                  className="text-4xl font-bold text-gradient mb-2"
                  whileHover={{ scale: 1.1 }}
                >
                  {stat.number}
                </motion.h3>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        ref={ctaRef}
        className="py-20 relative overflow-hidden"
        id="community"
      >
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            onError={(e) => {
              console.warn('Video failed to load, falling back to gradient background');
              e.currentTarget.style.display = 'none';
            }}
          >
            <source src="/backgrounds/bg_vid1.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        {/* Fallback gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 z-0" />
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h2 
            className="text-5xl font-bold mb-8 text-white text-shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            Ready to Start Earning?
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-300 mb-12 leading-relaxed text-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Join thousands of gamers who are already earning real rewards while playing their favorite games. 
            Your adventure in the QuestVerse starts now.
          </motion.p>
          
          <motion.button 
            className="px-16 py-6 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-2xl rounded-lg shadow-lg hover:shadow-xl hover:shadow-red-500/50 transition-all duration-300 hover-lift hover-glow border border-red-500"
            initial={{ opacity: 0, y: 20 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 25px 25px -5px rgba(220, 38, 38, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            Start Earning AVAX
          </motion.button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;

