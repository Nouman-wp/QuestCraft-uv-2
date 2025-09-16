import { AnimationVariants } from '@/types';
import { ANIMATION_DURATION, ANIMATION_EASE } from './constants';

export const fadeInUp: AnimationVariants = {
  hidden: { 
    opacity: 0, 
    y: 50 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: ANIMATION_DURATION.normal, 
      ease: ANIMATION_EASE.easeOut 
    }
  }
};

export const fadeInLeft: AnimationVariants = {
  hidden: { 
    opacity: 0, 
    x: -50 
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: ANIMATION_DURATION.normal, 
      ease: ANIMATION_EASE.easeOut 
    }
  }
};

export const fadeInRight: AnimationVariants = {
  hidden: { 
    opacity: 0, 
    x: 50 
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: ANIMATION_DURATION.normal, 
      ease: ANIMATION_EASE.easeOut 
    }
  }
};

export const scaleIn: AnimationVariants = {
  hidden: { 
    opacity: 0, 
    scale: 0.8 
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: ANIMATION_DURATION.normal, 
      ease: ANIMATION_EASE.easeOut 
    }
  }
};

export const staggerContainer: AnimationVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: ANIMATION_DURATION.normal,
      staggerChildren: 0.1
    }
  }
};

export const slideInFromBottom: AnimationVariants = {
  hidden: {
    opacity: 0,
    y: 100
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_DURATION.slow,
      ease: ANIMATION_EASE.easeOut
    }
  }
};

export const characterFloat = {
  animate: {
    y: [0, -15, 0],
    rotateY: [0, 8, 0],
    transition: {
      duration: 3.5,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Enhanced character animations for Avalanche theme
export const characterSlideInLeft: AnimationVariants = {
  hidden: {
    opacity: 0,
    x: -200,
    y: 50,
    scale: 0.8,
    rotateY: -20
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotateY: 0,
    transition: {
      duration: 1.4,
      ease: [0.25, 0.46, 0.45, 0.94],
      delay: 0.2
    }
  }
};

export const characterSlideInRight: AnimationVariants = {
  hidden: {
    opacity: 0,
    x: 200,
    y: 50,
    scale: 0.8,
    rotateY: 20
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotateY: 0,
    transition: {
      duration: 1.4,
      ease: [0.25, 0.46, 0.45, 0.94],
      delay: 0.2
    }
  }
};

// Red-themed particle animation
export const avalancheParticle = {
  animate: {
    y: [-10, -30, -10],
    opacity: [0.3, 0.8, 0.3],
    scale: [0.5, 1, 0.5],
    rotate: [0, 180, 360],
    transition: {
      duration: 2.5,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

export const particleFloat = {
  animate: {
    y: [-20, -40, -20],
    opacity: [0.5, 1, 0.5],
    scale: [0.8, 1.2, 0.8],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// GSAP Loading Animation Timeline
export const createLoadingAnimation = (onComplete: () => void) => {
  // This will be imported and used in LoadingScreen component
  return { onComplete };
};
