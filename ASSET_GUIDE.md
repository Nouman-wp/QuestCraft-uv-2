# 🎨 QuestVerse Asset Placement Guide

This guide shows you exactly where to place your game assets to achieve the stunning 3D effects and immersive experience.

## 📁 Directory Structure

```
questverse-landing/
└── public/
    ├── backgrounds/
    │   ├── minecraft_background.png
    │   ├── gta_background.png
    │   ├── roblox_background.png
    │   └── space_background.png
    ├── characters/
    │   ├── steve.png
    │   ├── michael.png
    │   ├── roblox_character.png
    │   └── future_character.png
    └── fonts/
        └── pricedown.otf
```

## 🎮 Asset Requirements

### Background Images (`/public/backgrounds/`)

#### `minecraft_background.png`
- **Theme:** Minecraft world scene
- **Content:** Grass blocks, stone, trees, sky, minecraft landscape
- **Size:** 1920x1080px minimum
- **Format:** PNG or JPG
- **Style:** Pixelated Minecraft aesthetic
- **Usage:** Parallax background for "Mine & Earn" section

#### `gta_background.png`
- **Theme:** GTA cityscape
- **Content:** Urban streets, buildings, neon lights, cars
- **Size:** 1920x1080px minimum
- **Format:** PNG or JPG
- **Style:** Realistic/photographic GTA aesthetic
- **Usage:** Parallax background for "Heist & Prosper" section

#### `roblox_background.png`
- **Theme:** Roblox game world
- **Content:** Colorful blocks, Roblox-style buildings, bright colors
- **Size:** 1920x1080px minimum
- **Format:** PNG or JPG
- **Style:** Blocky, colorful Roblox aesthetic
- **Usage:** Parallax background for "Create & Collect" section

#### `space_background.png`
- **Theme:** Futuristic/space scene
- **Content:** Stars, nebula, planets, sci-fi elements
- **Size:** 1920x1080px minimum
- **Format:** PNG or JPG
- **Style:** Futuristic, cyberpunk, or space aesthetic
- **Usage:** Parallax background for "More Universes Coming" section

### Character Images (`/public/characters/`)

#### `steve.png`
- **Character:** Minecraft Steve
- **Background:** **MUST BE TRANSPARENT** (PNG with alpha channel)
- **Size:** 400-600px width recommended
- **Pose:** Standing, facing forward or slightly angled
- **Style:** Minecraft pixelated character
- **Usage:** Positioned on RIGHT side with 3D hover effects

#### `michael.png`
- **Character:** GTA Michael De Santa
- **Background:** **MUST BE TRANSPARENT** (PNG with alpha channel)
- **Size:** 400-600px width recommended
- **Pose:** Standing, confident pose
- **Style:** Realistic GTA character model
- **Usage:** Positioned on LEFT side with 3D hover effects

#### `roblox_character.png`
- **Character:** Roblox avatar/character
- **Background:** **MUST BE TRANSPARENT** (PNG with alpha channel)
- **Size:** 400-600px width recommended
- **Pose:** Standing, friendly pose
- **Style:** Blocky Roblox character aesthetic
- **Usage:** Positioned on RIGHT side with 3D hover effects

#### `future_character.png`
- **Character:** Futuristic/sci-fi character
- **Background:** **MUST BE TRANSPARENT** (PNG with alpha channel)
- **Size:** 400-600px width recommended
- **Pose:** Standing, futuristic pose
- **Style:** Cyberpunk, space suit, or futuristic aesthetic
- **Usage:** Positioned on LEFT side with 3D hover effects

### Fonts (`/public/fonts/`)

#### `pricedown.otf`
- **Font:** Pricedown (GTA-style font)
- **Format:** OpenType Font (.otf)
- **Usage:** Special styling for GTA-themed sections
- **Source:** Available from GTA game files or font websites

## 🎯 3D Effect Implementation

### Character 3D Effects

The characters achieve 3D effects through:

1. **Transparent Background:** Essential for proper layering
2. **CSS 3D Transforms:** `transform: perspective(1000px) rotateY(10deg) rotateX(5deg)`
3. **Drop Shadow:** `filter: drop-shadow(0 25px 25px rgba(0,0,0,0.5))`
4. **Hover Animations:** Scale and rotation on mouse interaction
5. **Parallax Movement:** Characters move at different speeds during scroll

### Background Parallax

Backgrounds create depth through:

1. **Fixed Attachment:** `background-attachment: fixed`
2. **Layered Gradients:** Dark overlays for text readability
3. **Scroll-Based Movement:** Different scroll speeds for depth
4. **Animated Overlays:** Color gradients that shift over time

## 🔧 Technical Implementation

### CSS Classes Applied

```css
/* Character 3D Effect */
.character-3d {
  transform-style: preserve-3d;
  transition: transform 0.3s ease;
  filter: drop-shadow(0 25px 25px rgba(0,0,0,0.5));
}

.character-3d:hover {
  transform: perspective(1000px) rotateY(10deg) rotateX(5deg) scale(1.05);
}
```

### Animation Variants

```typescript
const characterVariants = {
  hidden: { 
    opacity: 0, 
    x: characterPosition === 'right' ? 50 : -50,
    scale: 0.8
  },
  visible: { 
    opacity: 1, 
    x: 0,
    scale: 1,
    transition: { 
      duration: 1, 
      ease: "easeOut" 
    }
  }
};
```

## 📏 Image Specifications

### Character Images
- **Format:** PNG with transparent background
- **Dimensions:** 400-600px width, maintain aspect ratio
- **Resolution:** 72-150 DPI for web
- **Compression:** Optimize for web (use tools like TinyPNG)
- **Alpha Channel:** Required for transparency effects

### Background Images
- **Format:** JPG (for file size) or PNG (for quality)
- **Dimensions:** 1920x1080px minimum (Full HD)
- **Aspect Ratio:** 16:9 for proper scaling
- **Resolution:** 72 DPI for web
- **Compression:** Balance quality vs file size

## 🎨 Design Tips

### Character Preparation
1. **Remove Background:** Use tools like Photoshop, GIMP, or remove.bg
2. **Clean Edges:** Ensure smooth alpha channel edges
3. **Proper Lighting:** Characters should have consistent lighting
4. **Pose Selection:** Choose dynamic, engaging poses
5. **Size Consistency:** Keep characters roughly the same scale

### Background Preparation
1. **High Resolution:** Start with high-res images for quality
2. **Composition:** Ensure important elements aren't covered by text
3. **Color Balance:** Maintain good contrast for text readability
4. **File Size:** Optimize for web loading speeds
5. **Thematic Consistency:** Match the game's visual style

## 🚀 Performance Optimization

### Image Loading
```typescript
// Preload critical images
const preloadImages = [
  '/backgrounds/minecraft_background.png',
  '/backgrounds/gta_background.png',
  '/backgrounds/roblox_background.png',
  '/characters/steve.png',
  '/characters/michael.png',
  '/characters/roblox_character.png'
];
```

### Lazy Loading
- Backgrounds load immediately for visual impact
- Characters may use lazy loading for performance
- Fallback images for failed loads

## 🔍 Quality Checklist

Before adding assets, ensure:

- [ ] Character images have transparent backgrounds
- [ ] All images are web-optimized (compressed)
- [ ] File names match exactly as specified
- [ ] Images are placed in correct directories
- [ ] Aspect ratios are maintained
- [ ] Colors match the theme aesthetics
- [ ] No copyright issues with assets

## 🛠️ Tools for Asset Preparation

### Background Removal
- **remove.bg** - AI-powered background removal
- **Photoshop** - Professional editing
- **GIMP** - Free alternative to Photoshop
- **Canva** - Online design tool

### Image Optimization
- **TinyPNG** - PNG compression
- **ImageOptim** - Mac image optimization
- **Squoosh** - Google's web-based optimizer
- **WebP Converter** - Modern format conversion

### Font Resources
- **Google Fonts** - Free web fonts
- **Font Squirrel** - Free commercial fonts
- **DaFont** - Large font collection
- **Adobe Fonts** - Professional font library

## 📱 Mobile Considerations

### Responsive Images
- Characters scale down appropriately on mobile
- Backgrounds maintain aspect ratio
- Touch interactions are optimized
- Loading performance is prioritized

### File Sizes
- Keep character PNGs under 500KB each
- Background images should be under 1MB each
- Use modern formats (WebP) when possible
- Implement progressive loading

## 🎯 Final Result

When properly implemented, you'll achieve:

✨ **Stunning 3D character effects** with hover animations
🌟 **Immersive parallax backgrounds** that create depth
🎮 **Game-authentic theming** for each universe
📱 **Responsive design** that works on all devices
⚡ **Smooth animations** and transitions
🔥 **Professional visual quality** that impresses users

---

**Place your assets correctly and watch QuestVerse come to life! 🚀**



