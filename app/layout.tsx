import './globals.css';
import Link from 'next/link';

export const metadata = { title: 'WHAT IF? — Change one thing. See what happens.', description: 'Interactive future simulations for impossible questions.' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><nav className="nav"><Link href="/" className="brand">WHAT IF<span>?</span></Link><div className="links"><Link href="/explore">Explore</Link><Link href="/dashboard">Dashboard</Link></div></nav>{children}</body></html>;
}