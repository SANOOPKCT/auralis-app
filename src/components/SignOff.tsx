import Link from 'next/link';

export default function SignOff() {
  return (
    <section className="max-w-[1440px] mx-auto px-10 mb-[140px] text-center flex flex-col items-center">
      <h2 className="font-h2 text-h2 text-primary mb-8 max-w-3xl leading-tight">The future of voice starts here</h2>
      <div className="flex flex-wrap justify-center items-center gap-4">
        <Link href="#" className="bg-primary text-on-primary px-6 py-3 rounded-full font-button text-button transition-all hover:bg-opacity-90">
          Get started
        </Link>
        <Link href="#" className="bg-[#F3F2EF] text-primary px-6 py-3 rounded-full font-button text-button transition-all hover:bg-surface-variant">
          Talk to sales
        </Link>
      </div>
    </section>
  );
}
