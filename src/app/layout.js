import '@/styles/globals.css';
import { SoundEngine } from '@/components/ui/SoundEngine';

export const metadata = {
  title: 'Marc Carmona | Web Developer, Mobile Developer & UI/UX Designer',
  description: 'Marc Joseph Carmona - Front End Developer and UI/UX Designer Portfolio',
  icons: {
    icon: '/MC-logo.webp',
    apple: '/MC-logo.webp',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/MC-logo.webp" type="image/webp" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning className="relative min-h-screen">
        {/* Global Web Audio Engine for Hover and Click sounds */}
        <SoundEngine />

        {/* Fixed Bryl Lim style top-right corner dot grid pattern */}
        <div 
          className="fixed top-0 right-0 w-[700px] h-[700px] pointer-events-none z-0 opacity-80"
          style={{
            backgroundImage: "radial-gradient(var(--dot-color, rgba(15, 23, 42, 0.16)) 1.2px, transparent 1.2px)",
            backgroundSize: "18px 18px",
            maskImage: "radial-gradient(circle at top right, black 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(circle at top right, black 30%, transparent 75%)",
          }}
        />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
