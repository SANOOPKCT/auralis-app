"use client";

import Link from "next/link";
import { useState } from "react";
import { FadeUp } from "@/components/animations/FadeUp";

export default function ContactSalesPage() {
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-background">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-40 dark:opacity-20 mix-blend-multiply">
        <div className="absolute rounded-full blur-[120px] w-[600px] h-[600px] bg-blue-400 top-[-200px] left-[-100px] animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute rounded-full blur-[120px] w-[500px] h-[500px] bg-purple-300 bottom-[-100px] right-[-100px] animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }}></div>
        <div className="absolute rounded-full blur-[120px] w-[400px] h-[400px] bg-indigo-200 top-[20%] right-[10%] animate-pulse" style={{ animationDuration: '10s', animationDelay: '4s' }}></div>
      </div>

      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 h-[72px] bg-surface/80 backdrop-blur-xl border-b border-outline-variant flex justify-between items-center px-10">
        <div className="flex items-center justify-between w-full max-w-[1440px] mx-auto h-full">
          <Link href="/" className="font-h3 text-[20px] tracking-tighter font-bold text-on-surface">Auralis</Link>
          <div className="hidden lg:flex items-center gap-8 h-full">
            <Link href="/" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">Studio</Link>
            <Link href="/" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">Agents</Link>
            <Link href="/" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">API</Link>
            <Link href="#" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">Resources</Link>
            <Link href="/enterprise" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">Enterprise</Link>
            <Link href="/enterprise#pricing" className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-200">Pricing</Link>
          </div>
          <div className="ml-auto lg:ml-0 flex items-center gap-4">
            <Link href="/signin" className="font-body-sm text-on-surface-variant hover:text-on-surface transition-colors hidden sm:block">Sign In</Link>
            <button className="bg-primary text-on-primary font-button px-6 py-2.5 rounded-full hover:opacity-90 transition-all duration-300">Contact Sales</button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative pt-[140px] pb-[180px] px-10 max-w-[1440px] mx-auto min-h-screen z-10 w-full">
        {/* Header Section */}
        <div className="mb-20">
          <FadeUp>
            <div className="md:w-2/3 lg:w-1/2">
              <h1 className="font-h1 text-[48px] md:text-h1 text-primary leading-none mb-6">
                Get in touch with our sales team
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Expert support for enterprise-grade AI voice infrastructure. Scale your operations with precision-engineered sonic technology.
              </p>
            </div>
          </FadeUp>
        </div>

        {/* Glass Container */}
        <FadeUp delay={0.1}>
          <div className="bg-surface/40 backdrop-blur-[40px] border border-white/20 dark:border-white/5 shadow-level-2 rounded-[32px] p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-16 relative overflow-hidden">
            {/* Decorative interior blur */}
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
            
            {/* Left: Contact Details */}
            <div className="flex flex-col justify-between space-y-12 z-10">
              <div className="space-y-10">
                <div>
                  <span className="font-caption text-caption text-on-surface-variant uppercase mb-4 block">Direct Reach</span>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-sm border border-outline-variant group-hover:scale-105 transition-transform">
                        <span className="material-symbols-outlined text-primary">mail</span>
                      </div>
                      <span className="font-h3 text-xl font-semibold text-primary">sales@auralis.ai</span>
                    </div>
                    <div className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-sm border border-outline-variant group-hover:scale-105 transition-transform">
                        <span className="material-symbols-outlined text-primary">call</span>
                      </div>
                      <span className="font-h3 text-xl font-semibold text-primary">+1 800-AURALIS</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <span className="font-caption text-caption text-on-surface-variant uppercase mb-4 block">HQ Location</span>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-sm border border-outline-variant shrink-0">
                      <span className="material-symbols-outlined text-primary">location_on</span>
                    </div>
                    <p className="font-body-lg text-base text-on-surface-variant mt-2.5 leading-relaxed">
                      101 Silicon Rail<br/>San Francisco, CA 94103<br/>United States
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="pt-8 border-t border-outline-variant">
                <p className="font-body-sm text-sm text-on-surface-variant">
                  Trusted by the world's most innovative engineering teams.
                </p>
                <div className="flex gap-8 mt-6 opacity-40 grayscale">
                  <img alt="Company 1" className="h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTvrkplOaTFKXarCmQKcmY_GiGqmBKhhvLQHR-8VIyrRs20TVREtOo1z42FMLtZ0QEs4Pg17Y26AN5zeyVPCoViRCh8pcSkQQHvsuwdXjtDYL2z_bQRdMYnSL7HoPeLr4w42vHqOA1Y4Z0-mUqGHNuqfF9IGoDRC5_G7yyY6oxgO-xdreHlk_a_VLLEk8poIAOvntO20hjVz0noj_mk_xXUvU0COPYkQzvbMx9Mb-4nqX6Re_9iCNk30N43hM6p6qhmYWO4EG_ZQ" />
                  <img alt="Company 2" className="h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNoPS4MqVn_rco4oyazXYW6ELxZ6FG0a8hGppYo_Rfw8cbTGvVYtHSql7ogs6N6zp3Q2P8vPXUR17427qwJdBIiUW2pJSvaZ-rK2SeeP7X2FDnbIADdosYUzred8Eh5fzg5reCFC4AV3UwZmDeyIHP512vnPh2ufDSfoB72ty3VDqlVM7N8UNejmK5aZIsjegq27Cd79M6cRF7BEkV_843W25BfPpmSPlv_SwLU8P0XbnFJqVn3jmUltkevsioFWuZxYS4MFckjg" />
                  <img alt="Company 3" className="h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVCpZKJweUlKiV4WpKv4YbWIQjmbisdUhzxdhldTxhkB3dbKuqVJ4C6nX1-PZ8yCDDKVVDGcvHjdf6I2Kgvyzufna6IQHG22frhD3kVE5bQsvhbcrLjCxZrYvc9c1SWPORoJ48qN2z586V8s0eDR5kLDnV1PK8INuoJQ6NMYERU6gqYSXaEWpDljVjv6YwymByicWX7g3hPfwF8psZuPTJKqlvHI9u9S_L1DONKTeIBipluhPPzBAHoQxYNlmyE1z5-Act4YAe4w" />
                </div>
              </div>
            </div>
            
            {/* Right: Contact Form */}
            <div className="z-10">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2 relative">
                  <label 
                    className={`font-caption text-caption uppercase ml-1 transition-colors ${focusedInput === 'fullName' ? 'text-primary' : 'text-on-surface-variant'}`}
                  >
                    Full Name
                  </label>
                  <input 
                    onFocus={() => setFocusedInput('fullName')}
                    onBlur={() => setFocusedInput(null)}
                    className="w-full bg-surface/50 border-0 border-b border-outline-variant focus:border-primary focus:ring-0 px-4 py-4 font-body-sm text-on-surface transition-all outline-none rounded-t-lg" 
                    placeholder="John Doe" 
                    type="text" 
                  />
                </div>
                <div className="space-y-2 relative">
                  <label 
                    className={`font-caption text-caption uppercase ml-1 transition-colors ${focusedInput === 'company' ? 'text-primary' : 'text-on-surface-variant'}`}
                  >
                    Company
                  </label>
                  <input 
                    onFocus={() => setFocusedInput('company')}
                    onBlur={() => setFocusedInput(null)}
                    className="w-full bg-surface/50 border-0 border-b border-outline-variant focus:border-primary focus:ring-0 px-4 py-4 font-body-sm text-on-surface transition-all outline-none rounded-t-lg" 
                    placeholder="Acme Corp" 
                    type="text" 
                  />
                </div>
                <div className="space-y-2 relative">
                  <label 
                    className={`font-caption text-caption uppercase ml-1 transition-colors ${focusedInput === 'message' ? 'text-primary' : 'text-on-surface-variant'}`}
                  >
                    Message
                  </label>
                  <textarea 
                    onFocus={() => setFocusedInput('message')}
                    onBlur={() => setFocusedInput(null)}
                    className="w-full bg-surface/50 border-0 border-b border-outline-variant focus:border-primary focus:ring-0 px-4 py-4 font-body-sm text-on-surface transition-all outline-none rounded-t-lg resize-none" 
                    placeholder="How can we help you scale?" 
                    rows={4}
                  ></textarea>
                </div>
                <div className="pt-4">
                  <button className="w-full bg-primary text-on-primary font-button text-button py-5 rounded-full hover:opacity-90 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group" type="submit">
                    Submit Inquiry
                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                  </button>
                  <p className="text-center font-caption text-xs text-on-surface-variant mt-4 opacity-60">
                    By clicking submit, you agree to our processing of your personal data.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </FadeUp>

        {/* Secondary Section: Visual Proof */}
        <FadeUp delay={0.2}>
          <div className="mt-[150px] grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-6 order-2 md:order-1">
              <div className="relative p-8 bg-surface/40 backdrop-blur-[40px] border border-outline-variant shadow-level-1 rounded-[24px]">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping"></div>
                  <span className="font-caption text-caption text-on-surface font-bold">Live Spectral Analysis</span>
                </div>
                {/* Audio Visualizer Placeholder */}
                <div className="flex items-end gap-2 h-32">
                  {[20, 60, 40, 70, 30, 85, 50, 95, 40].map((height, i) => (
                    <div 
                      key={i} 
                      className={`flex-1 rounded-full ${i % 2 === 0 ? 'bg-primary animate-pulse' : 'bg-primary/40'}`} 
                      style={{ 
                        height: `${height}%`,
                        animationDelay: `${i * 0.1}s` 
                      }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
            <div className="md:col-span-5 md:col-start-8 order-1 md:order-2 mb-12 md:mb-0">
              <h2 className="font-h2 text-3xl md:text-h2 text-primary mb-6">Built for scale. Layered for precision.</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                Our API infrastructure handles millions of concurrent streams with sub-50ms latency. Experience the future of human-agent interaction today.
              </p>
            </div>
          </div>
        </FadeUp>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 md:py-[80px] bg-surface border-t border-outline-variant z-10">
        <div className="max-w-[1440px] mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-h3 text-xl font-bold tracking-tighter text-on-surface">Auralis</div>
          <div className="flex flex-wrap justify-center gap-8">
            <Link href="#" className="font-body-sm text-sm text-on-surface-variant hover:text-on-surface transition-colors">Privacy Policy</Link>
            <Link href="#" className="font-body-sm text-sm text-on-surface-variant hover:text-on-surface transition-colors">Terms of Service</Link>
            <Link href="#" className="font-body-sm text-sm text-on-surface-variant hover:text-on-surface transition-colors">Security</Link>
            <Link href="#" className="font-body-sm text-sm text-on-surface-variant hover:text-on-surface transition-colors">Status</Link>
            <Link href="#" className="font-body-sm text-sm text-on-surface-variant hover:text-on-surface transition-colors">LinkedIn</Link>
            <Link href="#" className="font-body-sm text-sm text-on-surface-variant hover:text-on-surface transition-colors">Twitter</Link>
          </div>
          <div className="font-body-sm text-sm text-on-surface-variant">
            © 2024 Auralis AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
