import './globals.css';
import { Nav } from '@/components/Nav';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="min-h-screen p-6">
        <div className="mx-auto max-w-6xl space-y-4">
          <h1 className="text-2xl font-bold">asset-tracker-dashboard</h1>
          <Nav />
          {children}
        </div>
      </body>
    </html>
  );
}
