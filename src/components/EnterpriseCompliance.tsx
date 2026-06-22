import Link from 'next/link';
import { FadeUp } from '@/components/animations/FadeUp';
import { StaggerGrid, StaggerItem } from '@/components/animations/StaggerGrid';

export default function EnterpriseCompliance() {
  return (
    <section className="max-w-[1440px] mx-auto px-10 mb-[150px] grid grid-cols-1 md:grid-cols-2 gap-12 items-center border-y border-surface-variant py-[80px]">
      <FadeUp className="flex flex-col space-y-6">
        <h2 className="font-h2 text-h2 text-primary">Enterprise-grade security and scale</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Built from the ground up to meet the rigorous security and compliance requirements of modern enterprises. Your data is encrypted, isolated, and never used to train our base models without explicit consent.
        </p>
        <Link href="#" className="font-button text-button text-primary hover:underline inline-flex items-center pt-2">
          Learn about Enterprise <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
        </Link>
      </FadeUp>

      <StaggerGrid className="grid grid-cols-2 gap-6">
        <StaggerItem className="border border-outline-variant rounded-xl p-8 bg-surface-container-lowest flex flex-col items-center justify-center text-center h-40 shadow-sm hover:shadow-level-2 transition-shadow">
          <span className="font-h3 text-xl text-primary mb-2">SOC 2 Type II</span>
          <span className="font-caption text-xs text-on-surface-variant tracking-widest uppercase">Certified</span>
        </StaggerItem>
        <StaggerItem className="border border-outline-variant rounded-xl p-8 bg-surface-container-lowest flex flex-col items-center justify-center text-center h-40 shadow-sm hover:shadow-level-2 transition-shadow">
          <span className="font-h3 text-xl text-primary mb-2">GDPR</span>
          <span className="font-caption text-xs text-on-surface-variant tracking-widest uppercase">Compliant</span>
        </StaggerItem>
        <StaggerItem className="border border-outline-variant rounded-xl p-8 bg-surface-container-lowest flex flex-col items-center justify-center text-center h-40 shadow-sm hover:shadow-level-2 transition-shadow">
          <span className="font-h3 text-xl text-primary mb-2">HIPAA</span>
          <span className="font-caption text-xs text-on-surface-variant tracking-widest uppercase">Ready</span>
        </StaggerItem>
        <StaggerItem className="border border-outline-variant rounded-xl p-8 bg-surface-container-lowest flex flex-col items-center justify-center text-center h-40 shadow-sm hover:shadow-level-2 transition-shadow">
          <span className="font-h3 text-xl text-primary mb-2">99.99%</span>
          <span className="font-caption text-xs text-on-surface-variant tracking-widest uppercase">Uptime SLA</span>
        </StaggerItem>
      </StaggerGrid>
    </section>
  );
}
