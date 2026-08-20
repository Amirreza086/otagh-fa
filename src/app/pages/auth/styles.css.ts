import { keyframes, style } from '@vanilla-extract/css';
import { DefaultReset, color, config, toRem } from 'folds';

const floatIn = keyframes({
  '0%': {
    opacity: 0,
    transform: 'translateY(12px) scale(0.98)',
  },
  '100%': {
    opacity: 1,
    transform: 'translateY(0) scale(1)',
  },
});

export const AuthLayout = style({
  minHeight: '100%',
  backgroundColor: color.Background.Container,
  color: color.Background.OnContainer,
  padding: config.space.S400,
  paddingBottom: 0,
  position: 'relative',
  backgroundImage: `radial-gradient(1200px 500px at 80% -10%, ${color.Primary.Container} 0%, transparent 55%),
    radial-gradient(900px 420px at 0% 100%, ${color.Primary.Container} 0%, transparent 50%)`,
  '@media': {
    'screen and (max-width: 750px)': {
      padding: config.space.S200,
      paddingBottom: 0,
    },
  },
});

export const AuthCard = style({
  marginTop: '2vh',
  maxWidth: toRem(460),
  width: '100%',
  backgroundColor: color.Surface.Container,
  color: color.Surface.OnContainer,
  borderRadius: config.radii.R500,
  boxShadow: `0 18px 50px ${color.Other.Shadow}`,
  border: `${config.borderWidth.B300} solid ${color.Surface.ContainerLine}`,
  overflow: 'hidden',
  animation: `${floatIn} 420ms ease`,
});

export const AuthLogo = style([
  DefaultReset,
  {
    width: toRem(36),
    height: toRem(36),
    borderRadius: '50%',
    boxShadow: `0 0 0 3px ${color.Primary.Container}`,
  },
]);

export const AuthHeader = style({
  padding: `0 ${config.space.S400}`,
  borderBottomWidth: config.borderWidth.B300,
});

export const AuthCardContent = style({
  maxWidth: toRem(402),
  width: '100%',
  margin: 'auto',
  padding: config.space.S400,
  paddingTop: config.space.S700,
  paddingBottom: toRem(44),
  gap: toRem(44),
  '@media': {
    'screen and (max-width: 750px)': {
      padding: config.space.S400,
      paddingBottom: toRem(28),
      gap: toRem(28),
    },
  },
});

export const AuthFooter = style({
  padding: config.space.S200,
  paddingBottom: `calc(${config.space.S400} + env(safe-area-inset-bottom, 0px))`,
});
