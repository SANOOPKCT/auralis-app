import { StaggerGrid, StaggerItem } from '@/components/animations/StaggerGrid';

export default function UseCasesGrid() {
  const cases = [
    { icon: "support_agent", title: "Voice Assistants", desc: "Build highly responsive conversational agents for customer support and interactive experiences." },
    { icon: "menu_book", title: "Audiobooks", desc: "Convert vast libraries of text into engaging, emotive audiobooks with distinct character voices." },
    { icon: "translate", title: "Localization", desc: "Seamlessly translate and dub video content across 50+ languages while preserving the original speaker's tone." },
    { icon: "sports_esports", title: "Gaming", desc: "Generate thousands of lines of dynamic NPC dialogue without the need for extensive studio recording sessions." },
    { icon: "accessibility_new", title: "Accessibility", desc: "Enhance screen readers and educational tools with natural, fatigue-reducing synthetic speech." },
    { icon: "podcasts", title: "Podcasts", desc: "Automate news briefings, daily summaries, and article narration with broadcast-quality audio." }
  ];

  return (
    <section className="max-w-[1440px] mx-auto px-10 mb-[150px]">
      <div className="text-center mb-16">
        <h2 className="font-h2 text-h2 text-primary mb-4">Endless Applications</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[600px] mx-auto">
          From gaming to global enterprises, Auralis provides the infrastructure to power the next generation of voice-enabled products.
        </p>
      </div>

      <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cases.map((useCase, i) => (
          <StaggerItem key={i} className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-8 hover:bg-surface-variant/30 hover:shadow-level-2 transition-all duration-300 group shadow-sm">
            <span className="material-symbols-outlined text-4xl text-outline-variant mb-6 group-hover:text-primary transition-colors">{useCase.icon}</span>
            <h3 className="font-h3 text-xl text-primary mb-3">{useCase.title}</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              {useCase.desc}
            </p>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
