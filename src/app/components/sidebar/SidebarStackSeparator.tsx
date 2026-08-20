import React from 'react';
import { Line, toRem } from 'folds';
import { ScreenSize, useScreenSizeContext } from '../../hooks/useScreenSize';

export function SidebarStackSeparator() {
  const screenSize = useScreenSizeContext();
  const isMobile = screenSize === ScreenSize.Mobile;

  return (
    <Line
      role="separator"
      style={
        isMobile
          ? { height: toRem(28), margin: 'auto 0' }
          : { width: toRem(24), margin: '0 auto' }
      }
      variant="Background"
      size="300"
      direction={isMobile ? 'Vertical' : 'Horizontal'}
    />
  );
}
