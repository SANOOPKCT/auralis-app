import { FadeUp } from '@/components/animations/FadeUp';

export default function StudioModule() {
  return (
    <section className="max-w-[1440px] mx-auto px-10 mb-[180px]">
      <FadeUp>
        <div className="flex items-center gap-4 mb-8">
          <span className="font-caption text-caption bg-surface-variant text-on-surface px-3 py-1 rounded-full uppercase tracking-widest">Auralis Studio</span>
          <div className="h-px bg-outline-variant flex-grow opacity-50"></div>
        </div>
      </FadeUp>

      <FadeUp delay={0.2}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          <div className="lg:col-span-5">
            <h2 className="font-h2 text-h2 text-primary leading-tight">Create, refine, & scale audio in one place</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Our studio environment gives you fine-grained control over every phonetic detail. Craft the perfect voice output, layer background music, and sync sound effects to create engaging audio experiences.
            </p>
          </div>
        </div>
      </FadeUp>

      <FadeUp delay={0.4} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Large Card 1 */}
        <div className="bg-card-auralis rounded-xl p-8 border border-auralis h-[300px] flex flex-col justify-between relative overflow-hidden group hover:shadow-level-2 transition-shadow shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-surface-variant/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex justify-between items-start z-10">
            <span className="material-symbols-outlined text-on-surface-variant">edit_document</span>
          </div>
          <div className="z-10">
            <h4 className="font-h3 text-h3 mb-2">Soft Editor UI</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Write, format, and structure your audio scripts seamlessly.</p>
          </div>
        </div>

        {/* Large Card 2 */}
        <div className="bg-card-auralis rounded-xl p-8 border border-auralis h-[300px] flex flex-col justify-between relative overflow-hidden group hover:shadow-level-2 transition-shadow shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-surface-variant/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex justify-between items-start z-10">
            <span className="material-symbols-outlined text-on-surface-variant">closed_caption</span>
          </div>
          <div className="z-10">
            <h4 className="font-h3 text-h3 mb-2">Transcript Panel</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Automatically generate transcripts synced with your audio playback.</p>
          </div>
        </div>
      </FadeUp>

      <FadeUp delay={0.6} className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {/* Small Cards */}
        <div className="bg-panel-auralis rounded-xl p-6 border border-auralis flex flex-col gap-3 items-start hover:shadow-level-2 hover:bg-surface-variant/50 transition-all cursor-pointer shadow-sm">
          <span className="material-symbols-outlined text-primary">music_note</span>
          <span className="font-button text-button">Music</span>
        </div>
        <div className="bg-panel-auralis rounded-xl p-6 border border-auralis flex flex-col gap-3 items-start hover:shadow-level-2 hover:bg-surface-variant/50 transition-all cursor-pointer shadow-sm">
          <span className="material-symbols-outlined text-primary">graphic_eq</span>
          <span className="font-button text-button">SFX</span>
        </div>
        <div className="bg-panel-auralis rounded-xl p-6 border border-auralis flex flex-col gap-3 items-start hover:shadow-level-2 hover:bg-surface-variant/50 transition-all cursor-pointer shadow-sm">
          <span className="material-symbols-outlined text-primary">record_voice_over</span>
          <span className="font-button text-button">Voices</span>
        </div>
        <div className="bg-panel-auralis rounded-xl p-6 border border-auralis flex flex-col gap-3 items-start hover:shadow-level-2 hover:bg-surface-variant/50 transition-all cursor-pointer shadow-sm">
          <span className="material-symbols-outlined text-primary">movie</span>
          <span className="font-button text-button">Image & Video</span>
        </div>
      </FadeUp>
    </section>
  );
}
