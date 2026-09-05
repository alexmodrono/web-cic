import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Comillas Investment Club | Invest in your potential', description: 'The student finance community at Comillas ICAI–ICADE. Discover our investment programmes, events and alumni network. Founded in Madrid in 2019.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
