import { keyframes, style } from '@vanilla-extract/css';
import { color, config, toRem } from 'folds';

const pulse = keyframes({
  '0%': { transform: 'scale(0.96)', opacity: 0.7 },
  '50%': { transform: 'scale(1)', opacity: 1 },
  '100%': { transform: 'scale(0.96)', opacity: 0.7 },
});

export const SplashScreen = style({
  minHeight: '100%',
  backgroundColor: color.Background.Container,
  color: color.Background.OnContainer,
  backgroundImage: `radial-gradient(900px 420px at 50% -10%, ${color.Primary.Container} 0%, transparent 60%)`,
});

export const SplashScreenFooter = style({
  padding: `0 ${config.space.S400} calc(${config.space.S400} + env(safe-area-inset-bottom, 0px))`,
});

export const SplashLogo = style({
  width: toRem(72),
  height: toRem(72),
  borderRadius: '50%',
  animation: `${pulse} 2.2s ease-in-out infinite`,
  boxShadow: `0 12px 40px ${color.Other.Shadow}`,
});
