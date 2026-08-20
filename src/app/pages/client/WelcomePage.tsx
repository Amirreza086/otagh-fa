import React from 'react';
import { Box, Text, config, toRem } from 'folds';
import { Page, PageHero, PageHeroSection } from '../../components/page';
import CinnySVG from '../../../../public/res/svg/cinny.svg';

export function WelcomePage() {
  return (
    <Page>
      <Box
        grow="Yes"
        style={{ padding: config.space.S400, paddingBottom: config.space.S700 }}
        alignItems="Center"
        justifyContent="Center"
      >
        <PageHeroSection>
          <PageHero
            icon={
              <img
                width="88"
                height="88"
                src={CinnySVG}
                alt="لوگوی پرنده مقاومت"
                style={{
                  borderRadius: '50%',
                  boxShadow: `0 16px 40px rgba(15, 118, 110, 0.28)`,
                }}
              />
            }
            title="به پیام‌رسان پرنده مقاومت خوش آمدید"
            subTitle={
              <span>
                پیام‌رسانی غیرمتمرکز، امن و خصوصی برای آزادی گفتار.
                <br />
                گفت‌وگو را از فهرست اتاق‌ها شروع کنید یا یک اتاق تازه بسازید.
              </span>
            }
          >
            <Box justifyContent="Center" style={{ marginTop: toRem(8) }}>
              <Text size="T200" priority="300" align="Center">
                ساخته‌شده توسط امیررضا اسکندرزاده
              </Text>
            </Box>
          </PageHero>
        </PageHeroSection>
      </Box>
    </Page>
  );
}
