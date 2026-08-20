import { Box, Text } from 'folds';
import React, { ReactNode } from 'react';
import classNames from 'classnames';
import * as css from './SplashScreen.css';
import CinnySVG from '../../../../public/res/svg/cinny.svg';

type SplashScreenProps = {
  children: ReactNode;
};
export function SplashScreen({ children }: SplashScreenProps) {
  return (
    <Box className={classNames(css.SplashScreen)} direction="Column">
      {children}
      <Box
        className={css.SplashScreenFooter}
        shrink="No"
        alignItems="Center"
        justifyContent="Center"
        direction="Column"
        gap="300"
      >
        <img className={css.SplashLogo} src={CinnySVG} alt="" />
        <Text size="H2" align="Center">
          پیام‌رسان پرنده مقاومت
        </Text>
      </Box>
    </Box>
  );
}
