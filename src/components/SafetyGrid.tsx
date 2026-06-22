import { FadeUp } from '@/components/animations/FadeUp';
import { StaggerGrid, StaggerItem } from '@/components/animations/StaggerGrid';

export default function SafetyGrid() {
  return (
    <section className="w-full bg-surface-container py-[120px] mb-[180px]">
      <div className="max-w-[1440px] mx-auto px-10">
        <FadeUp className="text-center mb-16 max-w-[800px] mx-auto">
          <h2 className="font-h2 text-h2 text-primary mb-4">Built for safety</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Auralis is engineered to protect enterprise data and ensure ethical AI deployment across all generation workloads.
          </p>
        </FadeUp>
        
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant text-center shadow-sm hover:shadow-level-2 transition-shadow group">
            <span className="material-symbols-outlined text-4xl text-primary mb-4 block group-hover:scale-110 transition-transform">shield</span>
            <h4 className="font-h3 text-xl font-medium text-on-surface mb-2">Enterprise Security</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              SOC2 Type II and HIPAA compliant infrastructure designed for maximum isolation.
            </p>
          </StaggerItem>
          
          <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant text-center shadow-sm hover:shadow-level-2 transition-shadow group">
            <span className="material-symbols-outlined text-4xl text-primary mb-4 block group-hover:scale-110 transition-transform">lock</span>
            <h4 className="font-h3 text-xl font-medium text-on-surface mb-2">Data Privacy</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Your data is never used to train our base models without explicit enterprise consent.
            </p>
          </StaggerItem>
          
          <StaggerItem className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant text-center shadow-sm hover:shadow-level-2 transition-shadow group">
            <span className="material-symbols-outlined text-4xl text-primary mb-4 block group-hover:scale-110 transition-transform">policy</span>
            <h4 className="font-h3 text-xl font-medium text-on-surface mb-2">Compliance</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Global compliance coverage including GDPR, CCPA, and robust content moderation.
            </p>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  );
}
