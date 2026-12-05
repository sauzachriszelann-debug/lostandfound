import './globals.css';

export const metadata = {
  title: 'Campus Lost & Found Management System',
  icons: { icon: '/lostandfoundlogo.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
