import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-outline-variant bg-surface/80 backdrop-blur-2xl transition-all">
      <div className="max-w-[1440px] mx-auto px-10 flex justify-between items-center h-[72px]">
        <div className="flex items-center gap-12">
          <Link href="/" className="text-lg font-bold tracking-tighter text-on-surface text-[20px] font-h3">
            Auralis
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link href="#" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">Auralis Studio</Link>
            <Link href="#" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">Auralis Agents</Link>
            <Link href="#" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">Auralis API</Link>
            <Link href="#" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">Resources</Link>
            <Link href="/enterprise" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">Enterprise</Link>
            <Link href="/enterprise#pricing" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">Pricing</Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link href="#" className="bg-primary text-on-primary px-4 py-2 rounded-full font-button text-button transition-all hover:bg-opacity-90">
            Sign up
          </Link>
        </div>
      </div>
    </nav>
  );
}
