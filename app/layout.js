import './globals.css';

export const metadata = {
  title: 'Nerva SH.P.K. — Business financial management',
  description: 'Business financial management',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
