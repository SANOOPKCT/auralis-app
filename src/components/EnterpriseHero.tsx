import Link from 'next/link';
import { FadeUp } from '@/components/animations/FadeUp';

export default function EnterpriseHero() {
  return (
    <section className="max-w-[1440px] mx-auto px-10 flex flex-col items-center text-center mt-12 mb-[150px]">
      <FadeUp delay={0.1}>
        <div className="inline-flex items-center space-x-2 bg-surface-container-high px-4 py-2 rounded-full mb-8 border border-outline-variant shadow-sm">
          <span className="bg-primary text-on-primary text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full">New</span>
          <span className="font-body-sm text-sm font-medium text-on-surface">Auralis v2.0 is now live</span>
          <span className="material-symbols-outlined text-sm text-on-surface-variant">arrow_forward</span>
        </div>
      </FadeUp>
      
      <FadeUp delay={0.2}>
        <h1 className="font-h1 text-h1 text-on-surface max-w-[900px] mb-8">
          Create AI audio that sounds human
        </h1>
      </FadeUp>
      
      <FadeUp delay={0.3}>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[620px] mb-12">
          Experience the industry's most advanced text-to-speech engine. Scale your audio production globally with low-latency APIs and uncompromising reliability.
        </p>
      </FadeUp>
      
      <FadeUp delay={0.4}>
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-24">
          <Link href="#" className="bg-primary text-on-primary font-button text-button px-8 py-4 rounded-full hover:opacity-90 transition-opacity w-full sm:w-auto text-center">
            Start Building
          </Link>
          <Link href="#" className="bg-[#F3F2EF] text-primary font-button text-button px-8 py-4 rounded-full hover:bg-surface-container transition-colors w-full sm:w-auto text-center">
            Explore Platform
          </Link>
        </div>
      </FadeUp>

      {/* Hero Demo UI */}
      <FadeUp delay={0.6}>
        <div className="w-full max-w-[1024px] bg-surface-container-lowest border border-outline-variant rounded-[24px] p-2 shadow-level-2">
          <div className="bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/50 relative aspect-[16/9]">
            <img 
              alt="Abstract gradient representing sound waves" 
              className="w-full h-full object-cover opacity-80 mix-blend-multiply" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDt3qZ7fFv7mzDjeewCnbjQTTcH04fSkloanD4bfVM90-2PYG__CVQ-N8TcLY9tEmAg2QbBhpoOz4iaEmun7jp-asXydQCua3dFKrV8Zp3Q32WW8YyxGzV5tWlg2tWF6jclRMflBEXtP6BAGuePA4EHdx4u5WThcF51oAi8tVuWsFnu7QmUWMsw9Xg22VvlCF6lHZLevGGqrcw6wB-D8bcqFx5_Irm_JCT1uL-tyCS42B0Gctto69bo1dLDVK2vzVkfENIhpZO_Er8"
            />
          <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-surface-container-lowest to-transparent">
            <div className="bg-surface-container-lowest/90 backdrop-blur-2xl border border-outline-variant rounded-xl p-4 flex items-center justify-between shadow-level-2">
              <div className="flex items-center space-x-4">
                <button className="bg-primary text-on-primary w-10 h-10 rounded-full flex items-center justify-center hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined filled-icon">play_arrow</span>
                </button>
                <div>
                  <div className="font-body-sm text-sm font-medium text-on-surface">Synthesized Voice Output</div>
                  <div className="font-caption text-xs text-on-surface-variant">Model: Aura-v2-English</div>
                </div>
              </div>
              <div className="flex space-x-1">
                <div className="w-1 h-6 bg-primary rounded-full animate-pulse"></div>
                <div className="w-1 h-8 bg-primary rounded-full animate-pulse delay-75"></div>
                <div className="w-1 h-4 bg-primary rounded-full animate-pulse delay-150"></div>
                <div className="w-1 h-7 bg-primary rounded-full animate-pulse delay-200"></div>
                <div className="w-1 h-5 bg-outline-variant rounded-full"></div>
                <div className="w-1 h-3 bg-outline-variant rounded-full"></div>
                <div className="w-1 h-2 bg-outline-variant rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </FadeUp>
    </section>
  );
}
