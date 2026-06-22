import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-surface-variant bg-surface mt-auto pt-24 pb-12">
      <div className="max-w-[1440px] mx-auto px-10 mb-20 text-center">
        <h2 className="font-h2 text-h2 tracking-tighter text-on-surface mb-8">Ready to build?</h2>
        <button className="bg-primary text-on-primary font-button text-button px-8 py-4 rounded-full hover:opacity-90 transition-opacity active:scale-95 duration-200">
          Get Started with Auralis
        </button>
      </div>
      <div className="max-w-[1440px] mx-auto px-10 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-16">
        {/* Brand Column */}
        <div className="col-span-2 md:col-span-4 lg:col-span-2">
          <div className="font-h3 text-h3 font-bold tracking-tighter text-on-surface mb-6">Auralis</div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-6 pr-4">
            Precision-engineered voice infrastructure for the next generation of applications.
          </p>
          <div className="flex flex-col space-y-2">
            <label className="font-caption text-caption text-on-surface" htmlFor="email">Subscribe to updates</label>
            <div className="flex">
              <input className="bg-surface-container border border-outline-variant text-on-surface font-body-sm text-body-sm rounded-l-md px-3 py-2 w-full focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" id="email" placeholder="Email address" type="email" />
              <button className="bg-primary text-on-primary px-4 py-2 rounded-r-md font-button text-button hover:opacity-90">Join</button>
            </div>
          </div>
        </div>
        {/* Links Column 1 */}
        <div>
          <h4 className="font-caption text-caption uppercase tracking-widest text-on-surface mb-4">Products</h4>
          <ul className="space-y-3 font-body-sm text-body-sm text-on-surface-variant">
            <li><Link className="hover:text-primary transition-colors" href="#">Text to Speech</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="#">Speech to Text</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="#">Voice Cloning</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="/enterprise#pricing">Pricing</Link></li>
          </ul>
        </div>
        {/* Links Column 2 */}
        <div>
          <h4 className="font-caption text-caption uppercase tracking-widest text-on-surface mb-4">Developers</h4>
          <ul className="space-y-3 font-body-sm text-body-sm text-on-surface-variant">
            <li><Link className="hover:text-primary transition-colors" href="#">Documentation</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="#">API Reference</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="#">Status</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="#">Changelog</Link></li>
          </ul>
        </div>
        {/* Links Column 3 */}
        <div>
          <h4 className="font-caption text-caption uppercase tracking-widest text-on-surface mb-4">Company</h4>
          <ul className="space-y-3 font-body-sm text-body-sm text-on-surface-variant">
            <li><Link className="hover:text-primary transition-colors" href="#">About</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="#">Blog</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="#">Careers</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="#">Contact</Link></li>
          </ul>
        </div>
        {/* Links Column 4 */}
        <div>
          <h4 className="font-caption text-caption uppercase tracking-widest text-on-surface mb-4">Legal</h4>
          <ul className="space-y-3 font-body-sm text-body-sm text-on-surface-variant">
            <li><Link className="hover:text-primary transition-colors" href="#">Privacy</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="#">Terms</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="#">Security</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-10 pt-8 border-t border-surface-variant flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div className="font-body-sm text-body-sm text-on-surface-variant">
          © {new Date().getFullYear()} Auralis AI. Precision-engineered voice infrastructure.
        </div>
        <div className="flex space-x-4 text-on-surface-variant">
          <Link className="hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined text-[20px]">language</span></Link>
          <Link className="hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined text-[20px]">chat</span></Link>
        </div>
      </div>
    </footer>
  );
}
