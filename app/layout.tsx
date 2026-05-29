import './globals.css';

export const metadata = {
  title: 'Morpho — Image Converter',
  description: 'Convert any image in under a second. Private, free, no upload required.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}