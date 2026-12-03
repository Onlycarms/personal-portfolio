import '@/styles/globals.css';

export const metadata = {
  title: 'Marc Carmona | UX & Product Engineer',
  description: 'Marc Joseph Carmona — UX & Product Engineer, Interaction Architect & Rapid Prototyper specializing in code-first UI/UX with React, Next.js, Tailwind & AI-assisted workflows.',
  icons: {
    icon: '/MC-logo.webp',
    apple: '/MC-logo.webp',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if('scrollRestoration' in history){history.scrollRestoration='manual';}if(location.hash){history.replaceState(null,'',location.pathname+location.search);}window.scrollTo(0,0);`,
          }}
        />
        <link rel="icon" href="/MC-logo.webp" type="image/webp" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning className="relative min-h-screen">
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
