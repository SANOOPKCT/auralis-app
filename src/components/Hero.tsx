import Link from 'next/link';
import { FadeUp } from '@/components/animations/FadeUp';

export default function Hero() {
  return (
    <section className="max-w-[1440px] mx-auto px-10 mb-[140px]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col gap-8">
          <FadeUp delay={0.1}>
            <h1 className="font-h1 text-h1 text-primary">
              AI audio&nbsp;that sounds human
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <Link href="#" className="bg-primary text-on-primary px-6 py-3 rounded-full font-button text-button transition-all hover:bg-opacity-90">
                Sign up
              </Link>
              <Link href="#" className="bg-transparent border border-outline text-primary px-6 py-3 rounded-full font-button text-button transition-all hover:bg-surface-variant">
                Contact sales
              </Link>
            </div>
          </FadeUp>
        </div>
        <div className="lg:col-span-4 lg:col-start-9 flex justify-end">
          <FadeUp delay={0.3}>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-sm text-right lg:text-left pt-4">
              Experience the next generation of voice synthesis. Generate studio-quality, lifelike audio with unmatched emotional range, pacing, and precision for your applications.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
