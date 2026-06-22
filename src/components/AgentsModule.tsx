export default function AgentsModule() {
  return (
    <section className="max-w-[1440px] mx-auto px-10 mb-[140px]">
      <div className="flex items-center gap-4 mb-8">
        <span className="font-caption text-caption bg-surface-variant text-on-surface px-3 py-1 rounded-full uppercase tracking-widest">Auralis Agents</span>
        <div className="h-px bg-outline-variant flex-grow opacity-50"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
        <div className="lg:col-span-6">
          <h2 className="font-h2 text-h2 text-primary leading-tight">Build agents that listen, respond, and act</h2>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 flex items-end">
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Deploy conversational agents that listen, understand context, and respond in real-time with human-like nuances. Perfect for support, sales, and interactive experiences.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Agent Card 1 */}
        <div className="bg-card-auralis rounded-xl p-8 border border-auralis h-[450px] flex flex-col relative overflow-hidden group shadow-level-2">
          <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-60 transition-opacity duration-500">
            <div className="w-[200px] h-[200px] rounded-full bg-gradient-to-r from-blue-200 to-cyan-100 blur-2xl absolute -ml-20 -mt-20"></div>
            <div className="w-[200px] h-[200px] rounded-full bg-gradient-to-r from-purple-200 to-pink-100 blur-2xl absolute ml-20 mt-20"></div>
          </div>

          <div className="z-10 bg-surface/80 backdrop-blur-2xl self-start px-4 py-2 rounded-full border border-auralis font-caption text-caption mb-auto">
            Omnichannel agents
          </div>

          <div className="z-10 mt-auto bg-surface/90 backdrop-blur-2xl p-6 rounded-xl border border-auralis shadow-level-2">
            <div className="flex gap-4 items-center mb-4">
              <div className="w-10 h-10 bg-primary-container rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-on-primary-container text-sm">smart_toy</span>
              </div>
              <div className="bg-surface-variant px-4 py-3 rounded-2xl rounded-tl-sm font-body-sm text-body-sm">
                Hello! How can I assist you today?
              </div>
            </div>
            <div className="flex gap-4 items-center flex-row-reverse">
              <div className="w-10 h-10 bg-surface-variant rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-on-surface-variant text-sm">person</span>
              </div>
              <div className="bg-primary text-on-primary px-4 py-3 rounded-2xl rounded-tr-sm font-body-sm text-body-sm">
                I need help checking my deployment status.
              </div>
            </div>
          </div>
        </div>

        {/* Agent Card 2 */}
        <div className="bg-card-auralis rounded-xl p-8 border border-auralis h-[450px] flex flex-col relative overflow-hidden group shadow-level-2">
          <div className="absolute inset-0 flex items-end justify-center pb-8 opacity-50 group-hover:opacity-80 transition-opacity duration-500">
            {/* Abstract Chart Representation */}
            <div className="flex items-end gap-2 h-40 w-full px-8">
              <div className="w-full bg-surface-variant rounded-t-sm h-[30%]"></div>
              <div className="w-full bg-surface-variant rounded-t-sm h-[50%]"></div>
              <div className="w-full bg-primary/20 rounded-t-sm h-[80%] relative">
                <div className="absolute -top-3 -right-3 w-6 h-6 bg-primary rounded-full flex items-center justify-center border-2 border-surface"><div className="w-2 h-2 bg-surface rounded-full"></div></div>
              </div>
              <div className="w-full bg-surface-variant rounded-t-sm h-[60%]"></div>
              <div className="w-full bg-surface-variant rounded-t-sm h-[40%]"></div>
            </div>
          </div>

          <div className="z-10 bg-surface/80 backdrop-blur-2xl self-start px-4 py-2 rounded-full border border-auralis font-caption text-caption mb-auto">
            Analytics
          </div>

          <div className="z-10 mt-auto bg-surface/90 backdrop-blur-2xl p-6 rounded-xl border border-auralis shadow-level-2">
            <h4 className="font-h3 text-h3 mb-2">Deep Insights</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Monitor latency, track conversational success rates, and analyze user engagement with comprehensive dashboard metrics.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
