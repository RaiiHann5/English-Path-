import { Link } from 'react-router-dom';
import { Mail, ScrollText } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';

const SECTIONS = [
  {
    id: 'ownership',
    title: '1. Copyright ownership',
    body: (
      <>
        <p>
          All content on EnglishPath — including lesson materials, exercises,
          audio, video, illustrations, the EnglishPath name, and the
          EnglishPath logo — is the property of EnglishPath or its licensors
          and is protected by copyright, trademark, and other intellectual
          property laws.
        </p>
        <p>
          © {new Date().getFullYear()} EnglishPath. All rights reserved.
        </p>
      </>
    ),
  },
  {
    id: 'use-of-content',
    title: '2. Use of content',
    body: (
      <p>
        You may access and use EnglishPath content for your own personal,
        non-commercial learning. You may not copy, reproduce, redistribute,
        publicly perform, sell, or create derivative works from any part of
        the platform without prior written permission, except where
        explicitly allowed (for example, downloading a worksheet for
        personal study).
      </p>
    ),
  },
  {
    id: 'trademarks',
    title: '3. Trademarks',
    body: (
      <p>
        "EnglishPath" and the associated logo are trademarks of EnglishPath.
        You may not use our name, logo, or branding to imply endorsement or
        affiliation without our prior written consent. Other product and
        company names mentioned on the platform may be trademarks of their
        respective owners.
      </p>
    ),
  },
  {
    id: 'user-content',
    title: '4. User-generated content',
    body: (
      <p>
        If you submit content to EnglishPath — such as forum posts, written
        exercises, or messages to instructors — you retain ownership of it,
        but you grant EnglishPath a limited, non-exclusive license to use,
        display, and store that content as needed to operate and improve the
        platform.
      </p>
    ),
  },
  {
    id: 'third-party',
    title: '5. Third-party content & licenses',
    body: (
      <p>
        Some material on EnglishPath is licensed from third parties and
        remains subject to their respective copyrights. We take reasonable
        care to ensure third-party content is properly licensed; if you
        believe any content infringes your rights, please contact us using
        the details below.
      </p>
    ),
  },
  {
    id: 'infringement',
    title: '6. Reporting infringement',
    body: (
      <p>
        If you believe your copyrighted work has been used on EnglishPath in
        a way that constitutes infringement, please email{' '}
        <a
          href="mailto:legal@englishpath.com"
          className="font-bold text-blue hover:text-red"
        >
          legal@englishpath.com
        </a>{' '}
        with a description of the work, its location on our platform, and
        your contact information. We investigate and respond to all valid
        reports promptly.
      </p>
    ),
  },
  {
    id: 'changes',
    title: '7. Changes to this notice',
    body: (
      <p>
        We may update this notice from time to time to reflect changes in
        our practices or for legal reasons. Material changes will be
        reflected by an updated "last revised" date at the top of this page.
      </p>
    ),
  },
];

export default function Copyright() {
  return (
    <main>
      <PageHeader
        eyebrow="copyright"
        title="Copyright Notice"
        subtitle={`Last revised: January 2026 — this page explains how EnglishPath's content is protected and how you may use it.`}
      />

      <section className="relative bg-bg pb-24 lg:pb-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-[280px_1fr] lg:gap-16 lg:px-10">
          {/* table of contents */}
          <Reveal>
            <div className="neo-flat sticky top-28 rounded-2xl bg-white p-6">
              <div className="flex items-center gap-2 text-ink">
                <ScrollText className="h-4.5 w-4.5 text-blue" />
                <span className="font-mono text-[11.5px] font-bold uppercase tracking-[0.08em]">
                  On this page
                </span>
              </div>
              <ul className="mt-4 flex flex-col gap-2.5">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="link-draw block text-[13.5px] font-medium text-ink/65 hover:text-ink"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t-2 border-ink/10 pt-5">
                <p className="text-[12.5px] text-ink/50">Questions about this notice?</p>
                <Link
                  to="/contact"
                  className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-bold text-blue hover:text-red"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Contact legal team
                </Link>
              </div>
            </div>
          </Reveal>

          {/* legal sections */}
          <div className="flex flex-col gap-10">
            {SECTIONS.map((s, i) => (
              <Reveal key={s.id} delay={Math.min(i, 5) * 60}>
                <div id={s.id} className="scroll-mt-28">
                  <h2 className="font-display text-[21px] font-bold text-ink sm:text-[23px]">
                    {s.title}
                  </h2>
                  <div className="mt-3 flex flex-col gap-3 text-[14.5px] leading-relaxed text-ink/65">
                    {s.body}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={80}>
              <div className="neo-flat rounded-2xl bg-bg-soft p-6">
                <p className="text-[13.5px] leading-relaxed text-ink/55">
                  This notice is provided for general informational purposes
                  and does not constitute legal advice. For questions about
                  your specific rights or obligations, please consult a
                  qualified professional.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
