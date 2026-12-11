// The home page is the static file public/index.html (see next.config.mjs).
// This layout only wraps Next's own pages, such as the 404.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
