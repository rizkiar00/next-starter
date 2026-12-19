import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Building2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  type LucideIcon,
} from 'lucide-react'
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
    company: 'Bank Sinarmas · Shariah Platform',
    period: 'January 2024 — Present',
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
    period: 'July 2021 — January 2024',
    location: 'Jakarta, Indonesia',
    highlights: [
      'Reverse-engineered the Sunline framework to build Java mobile banking modules: bill payment, Time Deposit and Target Saving.',
      'Built Java and ReactJS back-office web apps for customer onboarding and registration approval.',
    ],
  },
]

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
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

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <section className="grid gap-10 border-b border-slate-200 pb-14 lg:grid-cols-[1fr_360px] lg:items-end">
          <div>
            <p className="eyebrow">Backend engineer (Golang) · Banking and fintech systems</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">
              Rizki Achmad Riyanto
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              Backend engineer with 5 years in banking systems and 2+ years of production Golang. I rebuild
              legacy and low-code systems in Golang using agentic AI workflows, and cut API response time by
              80%+ through query optimization.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-cyan-700" />
                South Tangerang, Indonesia
              </span>
              <a
                className="inline-flex items-center gap-2 hover:text-cyan-700"
                href="mailto:rizkiar2198@gmail.com"
              >
                <Mail className="h-4 w-4 text-cyan-700" />
                rizkiar2198@gmail.com
              </a>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <ProfileLink
              icon={Github}
              label="GitHub"
              detail="rizkiar00"
              href="https://github.com/rizkiar00"
            />
            <ProfileLink
              icon={Linkedin}
              label="LinkedIn"
              detail="rizki-achmad-riyanto"
              href="https://www.linkedin.com/in/rizki-achmad-riyanto"
            />
          </div>
        </section>

        <ProfileSection number="01" title="Expertise">
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <article className="panel p-5" key={group.label}>
                <h3 className="font-semibold text-slate-900">{group.label}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </ProfileSection>

        <ProfileSection number="02" title="Experience" bordered>
          <div className="space-y-10">
            {experience.map((item) => (
              <article className="relative border-l-2 border-cyan-200 pl-7" key={item.role}>
                <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-cyan-600 bg-white" />
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{item.role}</h3>
                    <p className="mt-1 font-medium text-cyan-700">{item.company}</p>
                  </div>
                  <div className="text-sm text-slate-500 sm:text-right">
                    <p>{item.period}</p>
                    <p>{item.location}</p>
                  </div>
                </div>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
                  {item.highlights.map((highlight) => (
                    <li className="flex gap-3" key={highlight}>
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-600" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </ProfileSection>

        <ProfileSection number="03" title="Selected work" bordered>
          <article className="overflow-hidden rounded-2xl bg-slate-900 p-7 text-white sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
              Personal project · this website
            </p>
            <h3 className="mt-3 text-2xl font-semibold">Rizki Starter</h3>
            <p className="mt-3 max-w-2xl leading-7 text-slate-300">
              A Go (Echo) API with a React and TypeScript console, deployed on Google Cloud Run with
              PostgreSQL on Neon. JWT sessions in an HttpOnly cookie, role-based access control, a
              contract-first OpenAPI spec, and database-backed change quotas that keep a public demo safe and
              cheap.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100"
                href="/dashboard#demo"
              >
                Try the live demo
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <DarkLink href={SWAGGER_URL} icon={BookOpen}>
                API docs (Swagger)
              </DarkLink>
              <DarkLink href={BACKEND_REPO} icon={Github}>
                Backend code
              </DarkLink>
              <DarkLink href={FRONTEND_REPO} icon={Github}>
                Frontend code
              </DarkLink>
            </div>
          </article>
        </ProfileSection>

        <ProfileSection number="04" title="Education" bordered>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="panel p-6">
              <GraduationCap className="h-6 w-6 text-cyan-700" />
              <h3 className="mt-4 font-semibold text-slate-900">Bachelor of Informatics</h3>
              <p className="mt-1 text-sm text-slate-600">Telkom University · 2016–2020</p>
              <p className="mt-3 text-sm font-medium text-slate-800">GPA 3.57 / 4.00</p>
            </article>
            <article className="panel p-6">
              <Building2 className="h-6 w-6 text-cyan-700" />
              <h3 className="mt-4 font-semibold text-slate-900">IEEE Conference Proceedings, 2021</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Discretizing Whale Optimization Algorithm (WOA) to Optimize Long Short-Term Memory (LSTM)
              </p>
              <a
                className="link mt-3 inline-flex items-center gap-1 text-sm"
                href="https://ieeexplore.ieee.org/document/9331972"
                target="_blank"
                rel="noreferrer"
              >
                View publication <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </article>
          </div>
        </ProfileSection>
      </div>
    </main>
  )
}

function ProfileSection({
  number,
  title,
  bordered,
  children,
}: {
  number: string
  title: string
  bordered?: boolean
  children: ReactNode
}) {
  return (
    <section
      className={`grid gap-10 py-14 lg:grid-cols-[240px_1fr] ${bordered ? 'border-t border-slate-200' : ''}`}
    >
      <div>
        <p className="text-xs font-semibold tracking-[0.18em] text-cyan-700">{number}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">{title}</h2>
      </div>
      {children}
    </section>
  )
}

function DarkLink({ href, icon: Icon, children }: { href: string; icon: LucideIcon; children: ReactNode }) {
  return (
    <a
      className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      <Icon className="h-4 w-4" />
      {children}
    </a>
  )
}

function ProfileLink({
  icon: Icon,
  label,
  detail,
  href,
}: {
  icon: LucideIcon
  label: string
  detail: string
  href: string
}) {
  return (
    <a
      className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-md"
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-700 group-hover:bg-cyan-50 group-hover:text-cyan-700">
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-slate-500">{label}</span>
        <span className="block truncate text-sm font-semibold text-slate-900">{detail}</span>
      </span>
      <ExternalLink className="h-4 w-4 text-slate-400" />
    </a>
  )
}
