import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import Container from '@/components/Container';
import { automationSystems } from '@/lib/data/automation';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return automationSystems.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const system = automationSystems.find((s) => s.slug === slug);
  return system ? { title: system.name, description: system.businessProblem } : {};
}

export default async function AutomationDetail({ params }: Props) {
  const { slug } = await params;
  const system = automationSystems.find((s) => s.slug === slug);
  if (!system) return notFound();

  const steps = [
    { title: 'Start', desc: system.workflow },
    { title: 'Automation', desc: system.aiProcessing },
    { title: 'Result', desc: system.result },
  ];

  return (
    <Container className="py-16 lg:py-24">
      <Link href="/automation" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft size={14} /> All automation
      </Link>

      <div className="mt-8 max-w-3xl">
        <span className="eyebrow">{system.kind}</span>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold text-ink tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
          {system.name}
        </h1>
        <p className="mt-4 text-lg text-muted leading-relaxed">{system.businessProblem}</p>
        {system.repoUrl && (
          <a
            href={system.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 border border-line rounded-md text-sm text-ink hover:border-faint"
          >
            Repo <ExternalLink size={14} />
          </a>
        )}
      </div>

      <h2 className="eyebrow mt-16">How it works</h2>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {steps.map((step) => (
          <div key={step.title} className="p-6 rounded-lg border border-line bg-surface">
            <h3 className="text-sm text-accent" style={{ fontFamily: 'var(--font-mono)' }}>{step.title}</h3>
            <p className="mt-3 text-sm text-muted leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="eyebrow mt-16">Built with</h2>
      <div className="mt-6 flex flex-wrap gap-2">
        {system.integrations.map((tool) => (
          <span key={tool} className="text-xs px-2.5 py-1.5 rounded border border-line text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
            {tool}
          </span>
        ))}
      </div>

      <div className="mt-20 border border-line rounded-lg p-8 bg-surface flex flex-wrap items-center justify-between gap-6">
        <p className="text-ink font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
          Need something similar for your team?
        </p>
        <Link href="/contact" className="px-5 py-3 rounded-md bg-accent text-bg font-semibold hover:opacity-90 transition-opacity">
          Get in touch
        </Link>
      </div>
    </Container>
  );
}
