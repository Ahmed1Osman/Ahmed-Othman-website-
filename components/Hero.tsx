import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Container from './Container';

export default function Hero() {
  return (
    <section className="relative border-b border-line">
      <Container className="py-16 lg:py-28 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-16 items-center">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <span className="status-dot" />
            <span className="eyebrow">Open to full-time & freelance work</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink leading-[1.1] max-w-3xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            I build web products and put useful AI inside them.
          </h1>

          <p className="mt-6 text-lg text-muted max-w-2xl leading-relaxed">
            I&apos;m Ahmed, a Full-Stack AI Engineer in Giza, Egypt. I take products from client
            requirements to production: web interfaces, APIs, databases, AI features, and cloud
            deployment. Most of my work is in healthcare and education, often in Arabic.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-3 bg-accent text-bg font-semibold rounded-md hover:opacity-90 transition-opacity"
            >
              View projects <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 border border-line text-ink font-semibold rounded-md hover:border-faint transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </div>

        <div className="order-first lg:order-last w-32 sm:w-40 lg:w-full aspect-square rounded-2xl overflow-hidden border border-line bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/ahmed-othman-ai-engineer.jpg"
            alt="Ahmed Othman, Full-Stack AI Engineer"
            width={1024}
            height={1024}
            className="w-full h-full object-cover scale-[1.18] origin-bottom"
          />
        </div>
      </Container>
    </section>
  );
}
