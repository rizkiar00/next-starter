import { ArrowLeft, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { BACKEND_REPO, FRONTEND_REPO, SWAGGER_URL } from '../../lib/site'

const summary =
  'Backend engineer with 5 years in banking systems and 2+ years of production Golang, rebuilding legacy and low-code systems in Golang.'

export const metadata: Metadata = {
  title: 'Rizki Achmad Riyanto, backend engineer',
  description: summary,
  openGraph: {
    type: 'profile',
    title: 'Rizki Achmad Riyanto, backend engineer (Golang)',
    description: summary,
  },
}

const skillGroups = [
  { label: 'Languages', items: ['Golang', 'Java', 'SQL', 'JavaScript'] },
  {
    label: 'Backend',
    items: ['REST API', 'Microservices', 'Clean Architecture', 'JWT Authentication', 'RBAC', 'Unit Testing'],
  },
  { label: 'Databases', items: ['PostgreSQL', 'SQL Server', 'Oracle', 'Redis'] },
  {
    label: 'DevOps',
    items: [
      'Docker',
      'Kubernetes',
      'Jenkins',
      'GitLab CI/CD',
      'ELK Stack',
      'SonarQube',
      'Google Cloud Platform',
    ],
  },
  {
    label: 'Frameworks & platforms',
    items: ['Spring Boot', 'Next.js', 'ReactJS', 'Pega Systems', 'Sunline Framework'],
  },
  {
    label: 'AI-assisted development',
    items: ['Agentic AI', 'LLM-assisted development', 'Custom AI skills and workflows'],
  },
]

const experience = [
  {
    role: 'Associate Software Development Engineer',
    company: 'Bank Sinarmas, Shariah Platform',
    period: 'January 2024 to present',
    location: 'Tangerang Selatan, Indonesia',
    highlights: [
      'Shipped Pega Customer Service and Teller, rebuilt in Golang and Next.js, to production in 2 weeks with 8 engineers, about 90% below the original man-day estimate.',
      'Part of the company-wide Pega phase-out (multi-billion Rupiah annual license): moved both apps to Golang for dozens of branches and head office (100+ daily users).',
      'Built an agentic AI workflow with custom skills that converts Pega XML into Golang code, holding 80–90% test coverage and SonarQube A ratings.',
      'Developed Customer Service from the start and onboarded 2 Java engineers to Golang and Pega.',
      'Advised on system design for other Pega migrations, reusing existing SQL Server and file storage to cut migration time and risk.',
      'Owned role access, authentication and authorization per IT Security policy, and set up CI, environments and secrets for SIT, UAT and production.',
      'Delivered a new customer-facing Golang app with Redis caching to production as technical PIC.',
      'Migrated Core Loan services from ASP Classic to Golang with JWT-secured REST APIs, added Redis caching for access control, and cut API response time by 80%+ through query optimization.',
      'Designed solutions for two financing platforms: a 6–10 level digital loan approval, and automated disbursement and profit-sharing for deals worth hundreds of billions of Rupiah.',
    ],
  },
  {
    role: 'Digital Solution Junior Developer',
    company: 'Bank Sinarmas',
    period: 'July 2021 to January 2024',
    location: 'Jakarta, Indonesia',
    highlights: [
      'Reverse-engineered the Sunline framework to build Java mobile banking modules: bill payment, Time Deposit and Target Saving.',
      'Built Java and ReactJS back-office web apps for customer onboarding and registration approval.',
    ],
  },
]

export default function ProfilePage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-slate-50/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
            href="/dashboard"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to the dashboard
          </Link>
          <a className="btn-primary" href="/resume/rizki-achmad-riyanto-resume.pdf" download>
            <Download className="h-4 w-4" />
            Download résumé
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <section className="pb-12">
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Rizki Achmad Riyanto
          </h1>
          <p className="mt-3 text-lg text-slate-700">
            Backend engineer (Golang), banking and fintech systems
          </p>
          <p className="mt-5 max-w-prose leading-7 text-slate-600">
            Backend engineer with 5 years in banking systems and 2+ years of production Golang. I rebuild
            legacy and low-code systems in Golang using agentic AI workflows, and cut API response time by
            80%+ through query optimization.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            <li className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-slate-400" />
              South Tangerang, Indonesia
            </li>
            <li>
              <a className="link inline-flex items-center gap-2" href="mailto:rizkiar2198@gmail.com">
                <Mail className="h-4 w-4" />
                rizkiar2198@gmail.com
              </a>
            </li>
            <li>
              <a
                className="link inline-flex items-center gap-2"
                href="https://github.com/rizkiar00"
                target="_blank"
                rel="noreferrer"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </li>
            <li>
              <a
                className="link inline-flex items-center gap-2"
                href="https://www.linkedin.com/in/rizki-achmad-riyanto"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </li>
          </ul>
        </section>

        <ProfileSection title="Experience">
          <ol className="space-y-10">
            {experience.map((item) => (
              <li className="relative border-l border-slate-300 pl-6" key={item.role}>
                <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-go-600" />
                <h3 className="text-lg font-semibold">{item.role}</h3>
                <p className="mt-0.5 text-slate-700">{item.company}</p>
                <p className="mt-0.5 text-sm text-slate-500">
                  {item.period}, {item.location}
                </p>
                <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 marker:text-slate-400">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </ProfileSection>

        <ProfileSection title="Skills">
          <dl className="divide-y divide-slate-200 border-y border-slate-200">
            {skillGroups.map((group) => (
              <div className="grid gap-1 py-3 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6" key={group.label}>
                <dt className="text-sm font-semibold text-slate-900">{group.label}</dt>
                <dd className="text-sm leading-6 text-slate-600">{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </ProfileSection>

        <ProfileSection title="Selected work">
          <article className="panel p-6">
            <h3 className="text-lg font-semibold">Rizki Starter, this website</h3>
            <p className="mt-2 max-w-prose text-sm leading-6 text-slate-600">
              A Go (Echo) API with a Next.js console, deployed on Google Cloud Run with PostgreSQL on Neon.
              JWT sessions in an HttpOnly cookie, role-based access control, a contract-first OpenAPI spec,
              and database-backed change limits that keep a public demo safe and cheap.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
              <Link className="btn-primary" href="/dashboard#demo">
                Try the live demo
              </Link>
              <a className="link" href={SWAGGER_URL} target="_blank" rel="noreferrer">
                API docs (Swagger)
              </a>
              <a className="link" href={BACKEND_REPO} target="_blank" rel="noreferrer">
                Backend code
              </a>
              <a className="link" href={FRONTEND_REPO} target="_blank" rel="noreferrer">
                Frontend code
              </a>
            </div>
          </article>
        </ProfileSection>

        <ProfileSection title="Education">
          <div className="space-y-6 text-sm leading-6">
            <div>
              <h3 className="font-semibold">Bachelor of Informatics, Telkom University</h3>
              <p className="text-slate-600">2016 to 2020, GPA 3.57 of 4.00</p>
            </div>
            <div>
              <h3 className="font-semibold">
                Discretizing Whale Optimization Algorithm (WOA) to Optimize Long Short-Term Memory (LSTM)
              </h3>
              <p className="text-slate-600">
                IEEE Conference Proceedings, 2021.{' '}
                <a
                  className="link"
                  href="https://ieeexplore.ieee.org/document/9331972"
                  target="_blank"
                  rel="noreferrer"
                >
                  Read the paper
                </a>
              </p>
            </div>
          </div>
        </ProfileSection>
      </main>
    </div>
  )
}

function ProfileSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-slate-200 py-12 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-10">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div>{children}</div>
    </section>
  )
}
