import './globals.css';

export const metadata = {
  title: 'Simplilearn Dallas Round Table - The Skills That Matter Next',
  description: 'Join us for an exclusive executive roundtable on preparing your workforce and leaders for the AI era. February 20, 2026 in Dallas.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
