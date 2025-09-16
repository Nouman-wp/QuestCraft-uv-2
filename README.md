# QuestVerse Landing Page

A modern, animated, and immersive landing page for QuestVerse - the ultimate Play-to-Earn cross-game questing platform.

## 🚀 Features

- **React + TypeScript** for type safety and modern development
- **Framer Motion** for smooth animations and scroll effects
- **GSAP** for advanced loading screen animations
- **Tailwind CSS** for responsive design and styling
- **Web3 Wallet Integration** with Ethers.js
- **Dark/Light Theme** toggle with localStorage persistence
- **Multi-Game Theming** (Minecraft, GTA, Roblox, Future)
- **3D Character Effects** with CSS transforms
- **Particle Systems** and visual effects
- **Mobile-First Design** with touch optimizations

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Asset Placement Guide

### Required Assets

Place the following assets in their respective directories:

#### Background Images (`/public/backgrounds/`)
- `minecraft_background.png` - Minecraft world scene
- `gta_background.png` - GTA cityscape/street scene
- `roblox_background.png` - Roblox game world scene
- `space_background.png` - Futuristic/space scene for "More Games Coming"

#### Character Images (`/public/characters/`)
- `steve.png` - Minecraft Steve character (transparent background)
- `michael.png` - GTA Michael character (transparent background)
- `roblox_character.png` - Roblox character (transparent background)
- `future_character.png` - Futuristic/sci-fi character (transparent background)

#### Fonts (`/public/fonts/`)
- `pricedown.otf` - GTA-style font for themed sections

### Image Requirements

**Character Images:**
- Format: PNG with transparent background
- Size: 400-600px width recommended
- Aspect Ratio: Portrait orientation preferred
- Background: Must be transparent for 3D effects

**Background Images:**
- Format: JPG or PNG
- Size: 1920x1080px minimum for full HD
- Quality: High resolution for parallax effects
- Content: Game-themed scenes that represent each universe

## 🎮 Game Themes

### Minecraft Theme
- **Colors:** Green (#7CB342), Emerald (#4CAF50)
- **Character:** Steve (right-aligned)
- **Background:** Minecraft world with blocks, grass, sky

### GTA Theme
- **Colors:** Yellow (#F4D03F), Orange (#FF6F00)
- **Character:** Michael (left-aligned)
- **Background:** Urban cityscape, streets, neon lights

### Roblox Theme
- **Colors:** Blue (#0066CC), Cyan (#00BCD4)
- **Character:** Roblox avatar (right-aligned)
- **Background:** Colorful Roblox world/game scene

### Future Theme
- **Colors:** Purple (#8B5CF6), Pink (#EC4899)
- **Character:** Sci-fi/futuristic character (left-aligned)
- **Background:** Space, cyberpunk, or futuristic scene

## 🔧 Configuration

### Wallet Integration
The app supports:
- MetaMask and Web3-compatible wallets
- BNB Smart Chain (BSC) network
- Automatic network switching
- Real Leather wallet support (as per user preference)

### Theme System
- Dark mode (default)
- Light mode toggle
- System preference detection
- localStorage persistence

### Animations
- GSAP loading screen with rotating mask effect
- Framer Motion scroll animations
- 3D character hover effects
- Particle systems
- Parallax backgrounds

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── GameSection.tsx # Game-specific sections
│   ├── LoadingScreen.tsx
│   ├── Navbar.tsx
│   └── Footer.tsx
├── hooks/              # Custom React hooks
│   ├── useWallet.ts    # Web3 wallet integration
│   ├── useTheme.ts     # Theme management
│   └── useScrollAnimation.ts
├── pages/              # Page components
│   └── LandingPage.tsx
├── styles/             # CSS and styling
│   └── globals.css
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   ├── constants.ts    # App constants
│   └── animations.ts   # Animation configurations
└── App.tsx             # Main app component
```

## 🎯 Performance Optimizations

- **Image Preloading:** Critical images loaded during initial screen
- **Code Splitting:** Components lazy-loaded where appropriate
- **Animation Performance:** GPU-accelerated transforms
- **Bundle Optimization:** Tree shaking and dead code elimination
- **Responsive Images:** Optimized for different screen sizes

## 🔒 Web3 Integration

### Wallet Connection
```typescript
// Connect to wallet
const { connectWallet, account, isConnected } = useWallet();

// Usage in component
<button onClick={connectWallet}>
  {isConnected ? formatAddress(account) : 'Connect Wallet'}
</button>
```

### Supported Networks
- BNB Smart Chain (BSC) Mainnet
- Automatic network switching
- Error handling for unsupported networks

## 🎨 Customization

### Adding New Games
1. Add game data to `GAME_DATA` in `src/utils/constants.ts`
2. Add theme colors to `THEME_COLORS`
3. Place assets in appropriate directories
4. Update type definitions if needed

### Modifying Animations
1. Edit animation variants in `src/utils/animations.ts`
2. Adjust timing and easing in component files
3. Customize GSAP timeline in `LoadingScreen.tsx`

### Theme Customization
1. Update colors in `tailwind.config.js`
2. Modify CSS custom properties in `globals.css`
3. Add new theme variants in components

## 📱 Mobile Optimization

- Touch-friendly interactions
- Responsive grid layouts
- Optimized animations for mobile
- Reduced motion support
- Mobile-specific hover states

## 🚀 Deployment

### Build Commands
```bash
# Production build
npm run build

# Build files will be in /dist directory
```

### Deployment Platforms
- **Vercel:** `vercel --prod`
- **Netlify:** Upload `/dist` folder
- **GitHub Pages:** Configure with GitHub Actions
- **Custom Server:** Serve `/dist` directory

## 🐛 Troubleshooting

### Common Issues

**Images not loading:**
- Check asset paths in `/public` directory
- Verify file names match constants in `constants.ts`
- Ensure images have correct permissions

**Wallet connection fails:**
- Install MetaMask or compatible wallet
- Check network configuration
- Verify BSC network is added to wallet

**Animations not working:**
- Check browser compatibility
- Verify reduced motion preferences
- Ensure GSAP and Framer Motion are installed

### Development Tips

**Hot Reload Issues:**
```bash
# Clear cache and restart
rm -rf node_modules/.cache
npm run dev
```

**Type Errors:**
```bash
# Check TypeScript compilation
npm run build
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- **Framer Motion** for smooth animations
- **GSAP** for advanced loading effects
- **Tailwind CSS** for rapid styling
- **Ethers.js** for Web3 integration
- **Lucide React** for beautiful icons

---

**Ready to build the future of gaming? Welcome to QuestVerse! 🎮✨**