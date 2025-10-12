// app/layout.js
import './globals.css';
import { SpeedInsights } from '@vercel/speed-insights/next';

export const metadata = {
  title: 'TechMind AI',
  description: 'TechMind AI App',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Add SpeedInsights at the top */}
        <SpeedInsights />
        {children}
      </body>
    </html>
  );
}
