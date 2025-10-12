import './globals.css';

export const metadata = {
  title: 'C-Drama Universe',
  description: 'All your favorite Chinese dramas with episodes!',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">{children}</body>
    </html>
  );
}
