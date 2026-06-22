"use client";

import Link from "next/link";
import { useState } from "react";
import { FadeUp } from "@/components/animations/FadeUp";

export default function SignInPage() {
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-background">
      {/* Background Orb */}
      <div 
        className="fixed top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full pointer-events-none z-0 mix-blend-multiply opacity-40 dark:opacity-20 blur-[120px]"
        style={{
          background: 'linear-gradient(to bottom right, #A855F7, #3B82F6, #EC4899)',
          animation: 'float 20s ease-in-out infinite alternate',
        }}
      />
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(5%, 10%) scale(1.1); }
          100% { transform: translate(-5%, 5%) scale(0.9); }
        }
      `}} />

      {/* Minimal TopNavBar */}
      <nav className="fixed top-0 w-full h-[72px] z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant">
        <div className="flex justify-between items-center px-10 max-w-[1440px] mx-auto h-full">
          <Link href="/" className="font-h3 text-[20px] font-bold tracking-tighter text-on-surface">
            Auralis
          </Link>
          <div className="hidden md:flex gap-8 items-center">
            <Link href="/" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">Platform</Link>
            <Link href="/enterprise" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">Enterprise</Link>
            <Link href="/enterprise#pricing" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">Pricing</Link>
          </div>
          <Link href="/signin" className="md:hidden font-body-sm text-on-surface font-medium">
            Sign In
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center pt-24 pb-12 px-6 z-10">
        <div className="w-full max-w-[480px]">
          <FadeUp delay={0.1} className="bg-surface/40 backdrop-blur-[40px] border border-white/20 dark:border-white/5 rounded-[32px] p-8 md:p-10 shadow-level-2 relative">
            {/* Header */}
            <div className="mb-10 text-center">
              <h1 className="font-h3 text-h3 text-on-surface mb-2">Create your Auralis account</h1>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Join the future of precision AI voice.</p>
            </div>

            {/* Form */}
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label 
                    className={`font-caption text-caption px-1 transition-colors ${focusedInput === 'firstName' ? 'text-primary' : 'text-on-surface-variant'}`} 
                    htmlFor="first_name"
                  >
                    FIRST NAME
                  </label>
                  <input 
                    onFocus={() => setFocusedInput('firstName')}
                    onBlur={() => setFocusedInput(null)}
                    className="w-full h-12 px-4 rounded-xl border border-outline-variant bg-surface/50 text-on-surface focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none" 
                    id="first_name" 
                    placeholder="Jan" 
                    type="text"
                  />
                </div>
                <div className="space-y-1.5">
                  <label 
                    className={`font-caption text-caption px-1 transition-colors ${focusedInput === 'lastName' ? 'text-primary' : 'text-on-surface-variant'}`} 
                    htmlFor="last_name"
                  >
                    LAST NAME
                  </label>
                  <input 
                    onFocus={() => setFocusedInput('lastName')}
                    onBlur={() => setFocusedInput(null)}
                    className="w-full h-12 px-4 rounded-xl border border-outline-variant bg-surface/50 text-on-surface focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none" 
                    id="last_name" 
                    placeholder="Doe" 
                    type="text"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label 
                  className={`font-caption text-caption px-1 transition-colors ${focusedInput === 'email' ? 'text-primary' : 'text-on-surface-variant'}`} 
                  htmlFor="email"
                >
                  WORK EMAIL
                </label>
                <input 
                  onFocus={() => setFocusedInput('email')}
                  onBlur={() => setFocusedInput(null)}
                  className="w-full h-12 px-4 rounded-xl border border-outline-variant bg-surface/50 text-on-surface focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none" 
                  id="email" 
                  placeholder="jan@company.com" 
                  type="email"
                />
              </div>

              <div className="space-y-1.5">
                <label 
                  className={`font-caption text-caption px-1 transition-colors ${focusedInput === 'password' ? 'text-primary' : 'text-on-surface-variant'}`} 
                  htmlFor="password"
                >
                  PASSWORD
                </label>
                <input 
                  onFocus={() => setFocusedInput('password')}
                  onBlur={() => setFocusedInput(null)}
                  className="w-full h-12 px-4 rounded-xl border border-outline-variant bg-surface/50 text-on-surface focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none" 
                  id="password" 
                  placeholder="••••••••" 
                  type="password"
                />
              </div>

              <button className="w-full h-14 bg-primary text-on-primary rounded-full font-button text-button hover:opacity-90 active:scale-[0.98] transition-all duration-200 mt-2">
                Get Started
              </button>

              <div className="relative flex items-center py-4">
                <div className="flex-grow border-t border-outline-variant"></div>
                <span className="flex-shrink mx-4 font-caption text-caption text-on-surface-variant">OR CONTINUE WITH</span>
                <div className="flex-grow border-t border-outline-variant"></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-3 h-12 border border-outline-variant rounded-full bg-surface/50 hover:bg-surface-variant transition-colors group">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                  </svg>
                  <span className="font-button text-sm text-on-surface font-medium">Google</span>
                </button>
                <button className="flex items-center justify-center gap-3 h-12 border border-outline-variant rounded-full bg-surface/50 hover:bg-surface-variant transition-colors group">
                  <svg className="w-5 h-5 text-on-surface" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path>
                  </svg>
                  <span className="font-button text-sm text-on-surface font-medium">GitHub</span>
                </button>
              </div>
            </form>

            <p className="text-center mt-8 font-body-sm text-sm text-on-surface-variant">
              Already have an account? <Link href="/login" className="text-primary font-semibold hover:underline">Log in</Link>
            </p>
          </FadeUp>

          {/* Security Badge */}
          <FadeUp delay={0.2} className="mt-8 flex items-center justify-center gap-6 opacity-60">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-on-surface-variant">lock</span>
              <span className="font-caption text-caption text-on-surface-variant">256-BIT ENCRYPTION</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-on-surface-variant">verified_user</span>
              <span className="font-caption text-caption text-on-surface-variant">GDPR COMPLIANT</span>
            </div>
          </FadeUp>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 border-t border-outline-variant bg-transparent z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-10 max-w-[1440px] mx-auto">
          <div className="flex items-baseline gap-2">
            <span className="font-h3 text-h3 font-bold tracking-tighter text-on-surface">Auralis</span>
            <p className="font-caption text-caption text-on-surface-variant">© 2024 Auralis AI. Precision Engineered.</p>
          </div>
          <div className="flex gap-8">
            <Link href="#" className="font-caption text-caption text-on-surface-variant hover:text-on-surface transition-colors">Privacy Policy</Link>
            <Link href="#" className="font-caption text-caption text-on-surface-variant hover:text-on-surface transition-colors">Terms of Service</Link>
            <Link href="#" className="font-caption text-caption text-on-surface-variant hover:text-on-surface transition-colors">Security</Link>
            <Link href="#" className="font-caption text-caption text-on-surface-variant hover:text-on-surface transition-colors">Status</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
