import Link from 'next/link';
import { StaggerGrid, StaggerItem } from '@/components/animations/StaggerGrid';
import { FadeUp } from '@/components/animations/FadeUp';

export default function ProductGrid() {
  return (
    <section className="max-w-[1440px] mx-auto px-10 mb-[150px]">
      <FadeUp className="text-center mb-16">
        <h2 className="font-h2 text-h2 text-on-surface mb-4">Modular Audio Intelligence</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[600px] mx-auto">
          Deploy independent API modules or combine them to orchestrate end-to-end voice workflows tailored to your product.
        </p>
      </FadeUp>

      <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1 */}
        <StaggerItem className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 hover:shadow-level-2 transition-shadow duration-300 group flex flex-col h-full shadow-sm">
          <div className="mb-6 bg-surface-container h-40 rounded-lg overflow-hidden flex items-center justify-center relative">
            <span className="material-symbols-outlined text-4xl text-outline group-hover:text-primary transition-colors">record_voice_over</span>
          </div>
          <h3 className="font-h3 text-h3 text-on-surface mb-2">Text to Speech</h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-6 flex-grow">
            Convert written content into highly expressive, natural-sounding audio in over 50 languages with real-time streaming capabilities.
          </p>
          <Link href="#" className="font-button text-button text-primary hover:underline inline-flex items-center">
            Explore TTS <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
          </Link>
        </StaggerItem>

        {/* Card 2 */}
        <StaggerItem className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 hover:shadow-level-2 transition-shadow duration-300 group flex flex-col h-full shadow-sm">
          <div className="mb-6 bg-surface-container h-40 rounded-lg overflow-hidden flex items-center justify-center relative">
            <span className="material-symbols-outlined text-4xl text-outline group-hover:text-primary transition-colors">graphic_eq</span>
          </div>
          <h3 className="font-h3 text-h3 text-on-surface mb-2">Speech to Text</h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-6 flex-grow">
            Transcribe spoken audio with industry-leading accuracy, complete with speaker diarization, punctuation formatting, and timestamping.
          </p>
          <Link href="#" className="font-button text-button text-primary hover:underline inline-flex items-center">
            Explore STT <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
          </Link>
        </StaggerItem>

        {/* Card 3 */}
        <StaggerItem className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 hover:shadow-level-2 transition-shadow duration-300 group flex flex-col h-full shadow-sm">
          <div className="mb-6 bg-surface-container h-40 rounded-lg overflow-hidden flex items-center justify-center relative">
            <span className="material-symbols-outlined text-4xl text-outline group-hover:text-primary transition-colors">content_copy</span>
          </div>
          <h3 className="font-h3 text-h3 text-on-surface mb-2">Voice Cloning</h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-6 flex-grow">
            Generate custom voice identities from minutes of audio data. Maintain consistent brand voices across all your digital touchpoints.
          </p>
          <Link href="#" className="font-button text-button text-primary hover:underline inline-flex items-center">
            Explore Cloning <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
          </Link>
        </StaggerItem>
      </StaggerGrid>
    </section>
  );
}
