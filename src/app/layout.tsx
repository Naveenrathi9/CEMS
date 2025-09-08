import type { Metadata, Viewport } from 'next';
import 'react-toastify/dist/ReactToastify.css';
import 'react-tooltip/dist/react-tooltip.css';
import "react-datepicker/dist/react-datepicker.css";
import '@/styles/globals.scss';
import { primaryFont, SecondaryFont } from '@/config/fonts';
import CustomLayout from '@/components/Layouts/CustomLayout';
import { StoreProvider } from '@/store/storeProviders';
import { SessionProvider } from 'next-auth/react';
import AuthSync from '@/components/AuthSync';


export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export const metadata: Metadata = {
  title: 'Jindal JinSafe',
  description: 'Jindal JinSafe'
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SessionProvider>
      <StoreProvider>
        <html lang="en" suppressHydrationWarning={true}>
          <body
            suppressHydrationWarning={true}
            className={`admin-mainWrapper ${primaryFont.variable} ${SecondaryFont.variable}`}
          >
            <AuthSync />
            <CustomLayout>
              {children}
            </CustomLayout>

          </body>
        </html>
      </StoreProvider>
    </SessionProvider>
  );
}
