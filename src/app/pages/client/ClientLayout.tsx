import React, { ReactNode } from 'react';
import { Box } from 'folds';
import { ScreenSize, useScreenSizeContext } from '../../hooks/useScreenSize';

type ClientLayoutProps = {
  nav: ReactNode;
  children: ReactNode;
};
export function ClientLayout({ nav, children }: ClientLayoutProps) {
  const screenSize = useScreenSizeContext();
  const isMobile = screenSize === ScreenSize.Mobile;

  return (
    <Box grow="Yes" direction={isMobile ? 'Column' : 'Row'} style={{ minWidth: 0, minHeight: 0 }}>
      {!isMobile && <Box shrink="No">{nav}</Box>}
      <Box grow="Yes" style={{ minWidth: 0, minHeight: 0, overflow: 'hidden' }}>
        {children}
      </Box>
      {isMobile && <Box shrink="No">{nav}</Box>}
    </Box>
  );
}
