import type { Metadata } from 'next';
import Header from '@/components/Header';
import TrustFooter from '@/components/TrustFooter';
import './globals.css';
export const metadata: Metadata = {title: 'Bbeeyi Layisi | Good finds for campus', description: 'A transparent product discovery guide for the UMU Nkozi community.'};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body><a href="#main" className="skip">Skip to content</a><Header/><main id="main">{children}</main><TrustFooter/></body></html> }
