import './globals.css';

export const metadata = {
  title: 'Anas Mohamed Abdallah — Front-End Developer',
  description:
    'Front-end developer from Egypt building responsive web interfaces with HTML, CSS, JavaScript, React and Next.js.',
};

export const viewport = {
  themeColor: '#08090d',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
