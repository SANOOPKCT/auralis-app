"use client";

import { useState } from 'react';
import { StaggerGrid, StaggerItem } from '@/components/animations/StaggerGrid';
import { FadeUp } from '@/components/animations/FadeUp';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="max-w-[1440px] mx-auto px-10 mb-[150px] scroll-mt-32">
      <FadeUp className="text-center mb-12">
        <h2 className="font-h2 text-h2 text-primary mb-4">Simple, Transparent Pricing</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[600px] mx-auto mb-8">
          Start building for free, then scale seamlessly as your application grows. No hidden fees or complex usage tiers.
        </p>
        
        {/* Toggle */}
        <div className="flex items-center justify-center gap-4">
          <span className={`font-body-sm text-sm font-medium transition-colors ${!isAnnual ? 'text-primary' : 'text-on-surface-variant'}`}>Monthly</span>
          <button 
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-14 h-7 rounded-full bg-surface-variant border border-outline-variant relative flex items-center px-1 transition-colors hover:border-outline"
            aria-label="Toggle annual billing"
          >
            <div className={`w-5 h-5 rounded-full bg-primary transition-transform duration-300 ease-out ${isAnnual ? 'translate-x-7' : 'translate-x-0'}`} />
          </button>
          <span className={`font-body-sm text-sm font-medium transition-colors flex items-center gap-2 ${isAnnual ? 'text-primary' : 'text-on-surface-variant'}`}>
            Annually <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs">Save 20%</span>
          </span>
        </div>
      </FadeUp>

      <StaggerGrid className="flex flex-col lg:flex-row gap-6 justify-center items-stretch">
        {/* Free */}
        <StaggerItem className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 flex flex-col hover:shadow-level-2 transition-shadow shadow-sm">
          <h3 className="font-h3 text-lg font-medium text-primary mb-2">Free</h3>
          <div className="font-h2 text-3xl font-bold text-primary mb-6">$0<span className="font-body-sm text-sm font-normal text-on-surface-variant">/mo</span></div>
          <p className="font-body-sm text-sm text-on-surface-variant mb-8 flex-grow">Perfect for prototyping and personal projects.</p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center font-body-sm text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[16px] mr-2">check</span> 10,000 characters/mo</li>
            <li className="flex items-center font-body-sm text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[16px] mr-2">check</span> 5 standard voices</li>
            <li className="flex items-center font-body-sm text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[16px] mr-2">check</span> Community support</li>
          </ul>
          <button className="w-full py-3 px-4 rounded-full border border-outline-variant text-primary font-button hover:bg-surface-variant transition-colors">Get Started</button>
        </StaggerItem>

        {/* Starter */}
        <StaggerItem className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 flex flex-col hover:shadow-level-2 transition-shadow shadow-sm">
          <h3 className="font-h3 text-lg font-medium text-primary mb-2">Starter</h3>
          <div className="font-h2 text-3xl font-bold text-primary mb-6">
            ${isAnnual ? '24' : '29'}
            <span className="font-body-sm text-sm font-normal text-on-surface-variant">/mo</span>
          </div>
          <p className="font-body-sm text-sm text-on-surface-variant mb-8 flex-grow">For independent developers and small applications.</p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center font-body-sm text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[16px] mr-2">check</span> 100,000 characters/mo</li>
            <li className="flex items-center font-body-sm text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[16px] mr-2">check</span> 20 premium voices</li>
            <li className="flex items-center font-body-sm text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[16px] mr-2">check</span> Standard API access</li>
          </ul>
          <button className="w-full py-3 px-4 rounded-full border border-outline-variant text-primary font-button hover:bg-surface-variant transition-colors">Start Trial</button>
        </StaggerItem>

        {/* Pro (Emphasized) */}
        <StaggerItem className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 flex flex-col hover:shadow-level-2 transition-shadow shadow-sm relative transform lg:-translate-y-4">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-on-primary font-caption text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm">Most Popular</div>
          <h3 className="font-h3 text-lg font-medium text-primary mb-2 mt-2">Pro</h3>
          <div className="font-h2 text-3xl font-bold text-primary mb-1">
            ${isAnnual ? '79' : '99'}
            <span className="font-body-sm text-sm font-normal text-on-surface-variant">/mo</span>
          </div>
          {isAnnual && <div className="text-emerald-500 font-body-sm text-sm font-medium mb-5">Billed $948 yearly</div>}
          {!isAnnual && <div className="h-5 mb-5"></div>}
          <p className="font-body-sm text-sm text-on-surface-variant mb-8 flex-grow">For scaling applications and professional studios.</p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center font-body-sm text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[16px] mr-2">check</span> 500,000 characters/mo</li>
            <li className="flex items-center font-body-sm text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[16px] mr-2">check</span> All 100+ voices</li>
            <li className="flex items-center font-body-sm text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[16px] mr-2">check</span> 1 custom voice clone</li>
            <li className="flex items-center font-body-sm text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[16px] mr-2">check</span> Priority email support</li>
          </ul>
          <button className="w-full py-3 px-4 rounded-full bg-primary text-on-primary font-button hover:opacity-90 transition-opacity shadow-sm">Go Pro</button>
        </StaggerItem>

        {/* Enterprise */}
        <StaggerItem className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 flex flex-col hover:shadow-level-2 transition-shadow shadow-sm">
          <h3 className="font-h3 text-lg font-medium text-primary mb-2">Enterprise</h3>
          <div className="font-h2 text-3xl font-bold text-primary mb-6">Custom</div>
          <p className="font-body-sm text-sm text-on-surface-variant mb-8 flex-grow">For large organizations requiring scale and security.</p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center font-body-sm text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[16px] mr-2">check</span> Unlimited generation</li>
            <li className="flex items-center font-body-sm text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[16px] mr-2">check</span> SOC2 & HIPAA compliance</li>
            <li className="flex items-center font-body-sm text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[16px] mr-2">check</span> Dedicated infrastructure</li>
            <li className="flex items-center font-body-sm text-sm text-on-surface-variant"><span className="material-symbols-outlined text-primary text-[16px] mr-2">check</span> 24/7 dedicated support</li>
          </ul>
          <button className="w-full py-3 px-4 rounded-full border border-outline-variant text-primary font-button hover:bg-surface-variant transition-colors">Contact Sales</button>
        </StaggerItem>
      </StaggerGrid>
    </section>
  );
}
