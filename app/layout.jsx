import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'LIC Customer Registration',
  description: 'LIC Customer Registration Form',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}


