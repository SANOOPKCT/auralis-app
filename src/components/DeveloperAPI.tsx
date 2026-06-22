import Link from 'next/link';
import { FadeUp } from '@/components/animations/FadeUp';

export default function DeveloperAPI() {
  return (
    <section className="max-w-[1440px] mx-auto px-10 mb-[150px] grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <FadeUp delay={0.2} className="bg-[#111318] rounded-[24px] p-8 overflow-hidden shadow-level-2 border border-[#2A2B32] order-2 md:order-1">
        <div className="flex space-x-2 mb-6">
          <div className="w-3 h-3 rounded-full bg-white/20"></div>
          <div className="w-3 h-3 rounded-full bg-white/20"></div>
          <div className="w-3 h-3 rounded-full bg-white/20"></div>
        </div>
        <pre className="font-mono text-sm leading-relaxed text-zinc-300 overflow-x-auto whitespace-pre-wrap"><code><span className="text-pink-400">import</span> auralis

client <span className="text-pink-400">=</span> auralis.Client(api_key<span className="text-pink-400">=</span><span className="text-emerald-300">"YOUR_API_KEY"</span>)

response <span className="text-pink-400">=</span> client.audio.speech.create(
    model<span className="text-pink-400">=</span><span className="text-emerald-300">"aura-v2"</span>,
    voice<span className="text-pink-400">=</span><span className="text-emerald-300">"echo"</span>,
    input<span className="text-pink-400">=</span><span className="text-emerald-300">"Initialize audio synthesis protocol."</span>
)

response.stream_to_file(<span className="text-emerald-300">"output.mp3"</span>)</code></pre>
      </FadeUp>

      <FadeUp className="flex flex-col space-y-6 order-1 md:order-2">
        <h2 className="font-h2 text-h2 text-primary leading-tight">Built for Developers</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Integrate state-of-the-art voice generation into your application in minutes. Our APIs and SDKs are designed for maximum throughput, low latency, and ease of use.
        </p>
        <div className="flex flex-wrap gap-3 pt-4">
          <span className="px-4 py-2 bg-surface-variant rounded-full font-caption text-xs font-semibold text-on-surface">Low Latency &lt;50ms</span>
          <span className="px-4 py-2 bg-surface-variant rounded-full font-caption text-xs font-semibold text-on-surface">REST & WebSocket APIs</span>
          <span className="px-4 py-2 bg-surface-variant rounded-full font-caption text-xs font-semibold text-on-surface">Python & Node SDKs</span>
        </div>
        <Link href="#" className="font-button text-button text-primary hover:underline inline-flex items-center mt-6">
          Read the Documentation <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
        </Link>
      </FadeUp>
    </section>
  );
}
