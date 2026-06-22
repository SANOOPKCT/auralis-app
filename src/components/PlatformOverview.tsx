export default function PlatformOverview() {
  return (
    <section className="max-w-[1440px] mx-auto px-10 mb-[180px]">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="font-h2 text-h2 text-primary mb-6">Two systems, one shared intelligence layer</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Auralis provides a unified environment where high-fidelity voice generation meets robust agent infrastructure. Seamlessly orchestrate complex audio workflows and interactive voice experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Large Card 1 */}
        <div className="bg-card-auralis rounded-xl p-8 border border-auralis h-[300px] flex flex-col justify-between relative overflow-hidden group hover:shadow-level-2 transition-shadow shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/20 opacity-40 group-hover:opacity-60 transition-opacity"></div>
          <div className="flex justify-between items-start z-10">
            <span className="material-symbols-outlined text-on-surface-variant">edit_document</span>
          </div>
          <div className="z-10">
            <h4 className="font-h3 text-h3 mb-2">Soft Editor UI</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Design custom pronunciations, adjust pacing, and fine-tune emotion with intuitive controls.</p>
          </div>
        </div>

        {/* Large Card 2 */}
        <div className="bg-card-auralis rounded-xl p-8 border border-auralis h-[300px] flex flex-col justify-between relative overflow-hidden group hover:shadow-level-2 transition-shadow shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/20 opacity-40 group-hover:opacity-60 transition-opacity"></div>
          <div className="flex justify-between items-start z-10">
            <span className="material-symbols-outlined text-on-surface-variant">closed_caption</span>
          </div>
          <div className="z-10">
            <h4 className="font-h3 text-h3 mb-2">Transcript Panel</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Review generated speech with synchronized word-level timestamps and immediate playback.</p>
          </div>
        </div>
      </div>

      <div className="w-full aspect-[16/9] bg-panel-auralis rounded-xl border border-auralis flex items-center justify-center overflow-hidden relative group shadow-level-2">
        <img 
          alt="Dashboard Preview" 
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" 
          src="https://images.unsplash.com/photo-1604076913837-52ab5629fba9?q=80&w=987&auto=format&fit=crop" 
        />
        
        <div className="absolute inset-0 flex items-center justify-center z-20">
          {/* Glowing Accent Backgrounds */}
          <div className="absolute w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] -translate-x-20 -translate-y-10"></div>
          <div className="absolute w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] translate-x-20 translate-y-10"></div>
          
          {/* Glassmorphic Widget Container */}
          <div className="relative w-[440px] bg-white/25 backdrop-blur-2xl border border-white/40 rounded-xl p-8 shadow-level-2 flex flex-col gap-8">
            {/* Header: Status & Identifier */}
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-caption text-[11px] font-bold uppercase tracking-[0.25em] text-primary/50 mb-1">Neural Engine v4.2 PRO</span>
                <span className="font-body-sm text-sm font-semibold text-primary tracking-tight">Real-time Synthesis Active</span>
              </div>
              <div className="flex items-center gap-2.5 bg-emerald-500/15 px-3 py-1.5 rounded-full border border-emerald-500/25">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="font-caption text-[10px] font-bold text-emerald-700 uppercase tracking-widest">Studio Mode</span>
              </div>
            </div>

            {/* Enhanced Spectral Visualization */}
            <div className="flex items-end justify-between h-24 gap-1">
              <div className="w-1.5 bg-gradient-to-t from-blue-500/40 to-blue-500 rounded-full h-[25%]"></div>
              <div className="w-1.5 bg-gradient-to-t from-blue-500/40 to-blue-500 rounded-full h-[40%]"></div>
              <div className="w-1.5 bg-gradient-to-t from-blue-500/40 to-blue-500 rounded-full h-[65%]"></div>
              <div className="w-1.5 bg-gradient-to-t from-blue-500/40 to-blue-500 rounded-full h-[55%]"></div>
              <div className="w-1.5 bg-gradient-to-t from-purple-500/40 to-purple-600 rounded-full h-[85%]"></div>
              <div className="w-1.5 bg-gradient-to-t from-purple-500/40 to-purple-600 rounded-full h-[95%]"></div>
              <div className="w-1.5 bg-gradient-to-t from-purple-500/40 to-purple-600 rounded-full h-[70%]"></div>
              <div className="w-1.5 bg-gradient-to-t from-blue-500/40 to-blue-500 rounded-full h-[45%]"></div>
              <div className="w-1.5 bg-gradient-to-t from-blue-500/40 to-blue-500 rounded-full h-[60%]"></div>
              <div className="w-1.5 bg-gradient-to-t from-blue-500/40 to-blue-500 rounded-full h-[30%]"></div>
              <div className="w-1.5 bg-gradient-to-t from-blue-500/40 to-blue-500 rounded-full h-[50%]"></div>
              <div className="w-1.5 bg-gradient-to-t from-blue-500/40 to-blue-500 rounded-full h-[20%]"></div>
              <div className="w-1.5 bg-gradient-to-t from-blue-500/40 to-blue-500 rounded-full h-[35%]"></div>
              <div className="w-1.5 bg-gradient-to-t from-blue-500/40 to-blue-500 rounded-full h-[15%]"></div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-3 gap-6 py-2">
              <div className="flex flex-col gap-1">
                <span className="font-caption text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold">Latency</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold text-primary">24</span>
                  <span className="font-caption text-xs text-on-surface-variant font-medium">ms</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-caption text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold">Confidence</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold text-primary">99.8</span>
                  <span className="font-caption text-xs text-on-surface-variant font-medium">%</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-caption text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold">Stability</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold text-primary">0.02</span>
                  <span className="font-caption text-xs text-on-surface-variant font-medium">jitter</span>
                </div>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center justify-between border-t border-black/5 pt-6">
              <div className="flex items-center gap-6">
                <button className="material-symbols-outlined text-2xl text-primary/50 hover:text-primary transition-colors">skip_previous</button>
                <button className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-level-2 hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined fill text-2xl">play_arrow</span>
                </button>
                <button className="material-symbols-outlined text-2xl text-primary/50 hover:text-primary transition-colors">skip_next</button>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="font-caption text-[12px] font-mono font-bold text-primary bg-white/50 px-3 py-1 rounded-lg border border-white/60 shadow-sm">00:42.12</span>
                <span className="font-caption text-[9px] font-bold text-on-surface-variant/60 uppercase tracking-tighter">Total Length 04:20</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
