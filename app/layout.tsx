import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollEffects } from '@/components/ScrollEffects';
import './globals.css';
export const metadata: Metadata = {
  title: {default:'BuiltbyRod.me | Digital development studio',template:'%s | BuiltbyRod.me'},
  description:'Built by Rod is a founder-led digital studio creating custom websites, applications and business automation in Savannah, Georgia.',
  icons:{icon:'/assets/architect.svg'},
};
export const viewport: Viewport = {themeColor:'#0b0d10',width:'device-width',initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body suppressHydrationWarning><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/><ScrollEffects/></body></html>;
}
