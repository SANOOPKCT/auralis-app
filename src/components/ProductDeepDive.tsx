import { FadeUp } from '@/components/animations/FadeUp';

export default function ProductDeepDive() {
  return (
    <section className="max-w-[1440px] mx-auto px-10 mb-[150px] grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
      <FadeUp className="md:col-span-5 flex flex-col space-y-6">
        <span className="font-caption text-caption text-outline-variant uppercase tracking-widest bg-surface-variant w-fit px-3 py-1 rounded-full">Precision Control</span>
        <h2 className="font-h2 text-h2 text-primary leading-tight">Fine-tune every syllable</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Gain granular control over pronunciation, prosody, and emotional delivery. Our visual editor allows you to shape the exact audio experience you envision.
        </p>
        <ul className="space-y-4 pt-4">
          <li className="flex items-start">
            <span className="material-symbols-outlined text-primary mr-3 mt-1 text-[20px]">check_circle</span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">Phoneme-level pronunciation adjustments.</span>
          </li>
          <li className="flex items-start">
            <span className="material-symbols-outlined text-primary mr-3 mt-1 text-[20px]">check_circle</span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">Dynamic pacing and emphasis controls.</span>
          </li>
          <li className="flex items-start">
            <span className="material-symbols-outlined text-primary mr-3 mt-1 text-[20px]">check_circle</span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">Multi-speaker timeline orchestration.</span>
          </li>
        </ul>
      </FadeUp>

      <FadeUp delay={0.2} className="md:col-span-7 bg-panel-auralis border border-auralis rounded-[24px] p-8 shadow-level-2 relative overflow-hidden">
        <div className="bg-surface rounded-xl p-6 border border-auralis backdrop-blur-2xl shadow-sm">
          <div className="mb-4 font-caption text-[11px] font-bold text-on-surface-variant tracking-[0.2em] uppercase">Transcript Editor</div>
          
          <div className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant mb-6 font-mono text-sm text-on-surface leading-relaxed shadow-sm">
            "Hello, world. <span className="bg-primary/10 text-primary px-1 rounded border border-primary/20">This is</span> a synthesized voice output."
          </div>
          
          <div className="space-y-4 mb-8">
            <div>
              <div className="flex justify-between font-caption text-xs mb-1 text-on-surface-variant"><span>Stability</span><span>75%</span></div>
              <div className="h-2 bg-surface-variant rounded-full overflow-hidden"><div className="h-full bg-primary rounded-full w-3/4"></div></div>
            </div>
            <div>
              <div className="flex justify-between font-caption text-xs mb-1 text-on-surface-variant"><span>Clarity</span><span>90%</span></div>
              <div className="h-2 bg-surface-variant rounded-full overflow-hidden"><div className="h-full bg-primary rounded-full w-[90%]"></div></div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 border-t border-surface-variant pt-4 mt-6">
            <button className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center hover:scale-105 transition-transform shadow-sm">
              <span className="material-symbols-outlined filled-icon">play_arrow</span>
            </button>
            <div className="flex-grow h-1.5 bg-surface-variant rounded-full relative overflow-hidden">
              <div className="absolute left-0 top-0 h-full w-1/3 bg-primary rounded-full"></div>
            </div>
            <span className="font-caption text-[12px] font-mono text-on-surface-variant font-medium">0:04 / 0:12</span>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
