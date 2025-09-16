import React from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Twitter, Github, MessageCircle, Mail } from 'lucide-react';
import { SocialLink } from '@/types';

const Footer: React.FC = () => {
  const socialLinks: SocialLink[] = [
    { icon: <Twitter className="h-5 w-5" />, href: "#", label: "Twitter" },
    { icon: <MessageCircle className="h-5 w-5" />, href: "#", label: "Discord" },
    { icon: <Github className="h-5 w-5" />, href: "#", label: "GitHub" },
    { icon: <Mail className="h-5 w-5" />, href: "#", label: "Email" }
  ];

  const footerLinks = {
    "Platform": ["Games", "Features", "Rewards", "Leaderboard"],
    "Support": ["Help Center", "Community", "Documentation", "API"],
    "Company": ["About", "Blog", "Careers", "Press Kit"],
    "Legal": ["Privacy Policy", "Terms of Service", "Cookie Policy"]
  };

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div 
              className="flex items-center space-x-2 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <Gamepad2 className="h-8 w-8 text-red-500" />
              <span className="text-2xl font-bold text-gradient">
                QuestVerse
              </span>
            </motion.div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              The ultimate play-to-earn platform powered by Avalanche blockchain. 
              Turn your gaming skills into AVAX rewards and exclusive NFTs.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  className="p-2 glass rounded-lg hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={link.label}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 QuestVerse. All rights reserved. Built for the gaming community.
          </p>
          <p className="text-gray-400 text-sm mt-4 md:mt-0">
            Powered by Avalanche • Lightning Fast • Eco-Friendly
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

