import type { Metadata } from 'next';
import Container from '@/components/Container';
import { education, certifications, publications } from '@/lib/data/experience';

export const metadata: Metadata = {
  title: 'About',
  description: 'Full-Stack AI Engineer: background, research, education, and how I work.',
};

export default function About() {
  return (
    <Container className="py-24">
      <div className="flex items-start gap-6 flex-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/ahmed-othman-ai-engineer.jpg"
          alt="Ahmed Othman, Full-Stack AI Engineer"
          className="w-20 h-20 rounded-full object-cover border border-line shrink-0"
        />
        <div>
          <span className="eyebrow">About</span>
          <h1
            className="mt-3 text-4xl sm:text-5xl font-semibold text-ink tracking-tight max-w-3xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            I like taking an idea all the way to something people use.
          </h1>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6 text-muted leading-relaxed">
          <p>
            I&apos;m a Full-Stack AI Engineer with 2+ years of experience taking products from client
            requirements to production. I build web applications end to end, from React and TypeScript
            interfaces to Python and Go APIs, databases, and AWS deployment.
          </p>
          <p>
            I add AI where it helps the people using the product: agents that use tools, assistants
            that answer from your documents, voice conversations, and workflow automation. Much of
            this is in Arabic, where good tools are still limited.
          </p>
          <p>
            Most of my work is in healthcare and education software. I talk to clients directly, turn
            what they need into clear requirements, and lead the technical work. I use AI coding agents
            every day to plan, build, and test faster, and I review the code before it is released.
          </p>
          <p>
            I also teach AI and automation in Arabic to technical and non-technical people, which
            keeps me explaining things clearly.
          </p>

          <div className="pt-6">
            <h2 className="eyebrow">Research</h2>
            {publications.map((p) => (
              <a
                key={p.url}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block border border-line rounded-lg p-6 bg-surface hover:bg-surface-hover hover:border-faint transition-colors"
              >
                <p className="font-semibold text-ink" style={{ fontFamily: 'var(--font-display)' }}>{p.title}</p>
                <p className="mt-1 text-xs text-faint" style={{ fontFamily: 'var(--font-mono)' }}>{p.venue}</p>
                <p className="mt-3 text-sm">{p.summary}</p>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="border border-line rounded-lg p-6 bg-surface">
            <h3 className="eyebrow">Education</h3>
            <p className="mt-3 font-semibold text-ink" style={{ fontFamily: 'var(--font-display)' }}>
              {education.degree}
            </p>
            <p className="text-sm text-muted mt-1">{education.school} · {education.period}</p>
            <p className="text-sm text-faint mt-1">{education.grade}</p>

            <div className="mt-5 pt-5 border-t border-line">
              <p className="text-sm font-semibold text-ink">{education.gradProject.name}</p>
              <p className="text-xs text-faint mt-1" style={{ fontFamily: 'var(--font-mono)' }}>
                {education.gradProject.date}
              </p>
              <p className="mt-3 text-sm text-muted leading-relaxed">{education.gradProject.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {education.gradProject.tech.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded border border-line text-muted" style={{ fontFamily: 'var(--font-mono)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border border-line rounded-lg p-6 bg-surface">
            <h3 className="eyebrow">Certifications</h3>
            <ul className="mt-3 space-y-2">
              {certifications.map((c) => (
                <li key={c} className="text-sm text-muted flex gap-2">
                  <span className="text-accent">·</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Container>
  );
}
