import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SpendZero | No-Spend Challenge Tracker',
  description: 'Take control of your finances with SpendZero. Track your no-spend days, build streaks, and watch your savings grow.',
  keywords: ['no spend challenge', 'money saving', 'finance tracker', 'impulse control', 'savings'],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0d0c0b',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Living gradient background */}
        <div className="living-gradient" />

        {/* Subtle grain texture */}
        <div className="grain-overlay" />

        {/* Main content */}
        <div className="relative z-10 min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
