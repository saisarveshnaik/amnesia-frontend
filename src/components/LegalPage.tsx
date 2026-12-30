import type { ReactNode } from 'react'
import { SUPPORT_EMAIL, type LegalDocument } from '../legal/legalContent'

type LegalPageProps = {
  document: LegalDocument
  currentPath: string
}

const legalNav = [
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/refund-policy', label: 'Refund Policy' },
  { href: '/terms-of-service', label: 'Terms of Service' },
]

const linkClass = 'font-medium text-[#f6b45e] underline-offset-4 transition-colors hover:text-[#ffc987] hover:underline'

// Supports **bold** and [label](/path) inline markup in content strings.
function renderInline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/)
    if (bold) {
      return (
        <strong key={index} className="font-semibold text-[#eef1f6]">
          {bold[1]}
        </strong>
      )
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      return (
        <a key={index} href={link[2]} className={linkClass}>
          {link[1]}
        </a>
      )
    }
    return part
  })
}

function LegalPage({ document, currentPath }: LegalPageProps) {
  return (
    <article className="mx-auto max-w-[880px] pb-16">
      <nav aria-label="Legal documents" className="flex flex-wrap gap-2">
        {legalNav.map((item) => {
          const isActive = item.href === currentPath
          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors md:text-[15px] ${
                isActive
                  ? 'border-[#f3ad62] bg-[#f3ad62] text-[#04070e]'
                  : 'border-[#1a2434] text-[#c4cad5] hover:border-[#f3ad62] hover:text-[#f6b45e]'
              }`}
            >
              {item.label}
            </a>
          )
        })}
      </nav>

      <header className="mt-10 border-b border-[#141c2b] pb-8">
        <p className="text-[14px] font-bold uppercase tracking-[0.18em] text-[#f3ad62] md:text-[16px]">{document.eyebrow}</p>
        <h1 className="mt-4 text-[38px] font-extrabold leading-[1.08] text-[#eef1f6] sm:text-[48px] md:text-[56px]">{document.title}</h1>
        <p className="mt-5 text-[17px] leading-[1.6] text-[#a8b1c0] sm:text-[19px]">{document.intro}</p>
      </header>

      <div className="mt-10 space-y-10">
        {document.sections.map((section, index) => (
          <section key={section.heading} aria-labelledby={`legal-section-${index + 1}`}>
            <h2 id={`legal-section-${index + 1}`} className="flex gap-3 text-[22px] font-bold leading-tight text-[#eef1f6] md:text-[26px]">
              <span className="text-[#f3ad62]">{index + 1}.</span>
              <span>{section.heading}</span>
            </h2>
            <div className="mt-4 space-y-4 text-[16px] leading-[1.7] text-[#b3bbc8] md:text-[18px]">
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{renderInline(paragraph)}</p>)}
              {section.list && (
                <ul className="space-y-2.5">
                  {section.list.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#f3ad62]" />
                      <span>{renderInline(item)}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.closing?.map((paragraph) => <p key={paragraph}>{renderInline(paragraph)}</p>)}
              {section.showContactEmail && (
                <p>
                  Email:{' '}
                  <a href={`mailto:${SUPPORT_EMAIL}`} className={`${linkClass} break-all`}>
                    {SUPPORT_EMAIL}
                  </a>
                </p>
              )}
            </div>
          </section>
        ))}
      </div>

      {document.footnote && (
        <p className="mt-12 rounded-[16px] border border-[#1a2434] bg-[#070c15] px-5 py-4 text-[15px] leading-[1.6] text-[#a8b1c0] md:text-[17px]">
          {document.footnote}
        </p>
      )}
    </article>
  )
}

export default LegalPage
