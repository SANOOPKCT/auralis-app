import { FadeUp } from '@/components/animations/FadeUp';

export default function ResearchTimeline() {
  return (
    <section className="max-w-[1440px] mx-auto px-10 mb-[180px]">
      <FadeUp className="border-t border-outline-variant pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <h2 className="font-h2 text-h2 text-primary">Research</h2>
          </div>
          
          {/* Right Column (Timeline) */}
          <div className="lg:col-span-8 lg:col-start-5">
            <div className="flex flex-col gap-12 border-l border-outline-variant pl-8 relative">
              
              {/* Timeline Item 1 */}
              <div className="relative group">
                <div className="absolute -left-[37px] top-2 w-3 h-3 rounded-full bg-primary border-4 border-surface-container-lowest box-content group-hover:scale-125 transition-transform"></div>
                <span className="font-caption text-caption text-on-surface-variant uppercase tracking-widest block mb-2">2024</span>
                <h4 className="font-h3 text-xl font-medium text-on-surface mb-2">Aura V2 Architecture</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[600px]">
                  Introduced state-of-the-art zero-shot voice cloning and sub-150ms streaming latency, setting a new industry standard for real-time conversational AI.
                </p>
              </div>

              {/* Timeline Item 2 */}
              <div className="relative group">
                <div className="absolute -left-[37px] top-2 w-3 h-3 rounded-full bg-outline-variant border-4 border-surface-container-lowest box-content group-hover:bg-primary transition-colors"></div>
                <span className="font-caption text-caption text-on-surface-variant uppercase tracking-widest block mb-2">2023</span>
                <h4 className="font-h3 text-xl font-medium text-on-surface mb-2">Aura V1 Engine</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[600px]">
                  Launched our foundational acoustic model capable of hyper-realistic text-to-speech with robust emotional prosody control.
                </p>
              </div>

            </div>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
