export interface FaqItem {
  question: string
  answer: string
}

function cleanMarkdownToPlainText(raw: string): string {
  return raw
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/(^|\s)\*([^*\n]+)\*(?=\s|[.,;:!?)]|$)/g, '$1$2')
    .replace(/^[-*+]\s+/gm, '')
    .replace(/^\d+\.\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const FAQ_SECTION_HEADING_RE =
  /^##\s+[^\n]*(?:Sık(?:ça)?\s+Sorulan\s+Sorular|Frequently\s+Asked\s+Questions|\bSSS\b|\bFAQ\b)[^\n]*$/im

/**
 * Extracts structured Q&A pairs from a Markdown document's H2 FAQ section
 * (each question as an H3 heading, answer as the following paragraphs/list).
 */
export function extractFaqItems(markdown: string): FaqItem[] {
  if (!markdown) return []

  const sectionMatch = FAQ_SECTION_HEADING_RE.exec(markdown)
  if (!sectionMatch || sectionMatch.index === undefined) return []

  const afterHeading = markdown.slice(sectionMatch.index + sectionMatch[0].length)
  const nextH2Match = /\r?\n##\s+/.exec(afterHeading)
  const faqSection = nextH2Match ? afterHeading.slice(0, nextH2Match.index) : afterHeading

  const headingMatches = [...faqSection.matchAll(/^###\s+(.+?)\s*$/gm)]
  if (headingMatches.length === 0) return []

  const items: FaqItem[] = []
  for (let i = 0; i < headingMatches.length; i++) {
    const current = headingMatches[i]
    const next = headingMatches[i + 1]
    const question = cleanMarkdownToPlainText(current[1])
    const startIdx = (current.index ?? 0) + current[0].length
    const endIdx = next?.index ?? faqSection.length
    const answer = cleanMarkdownToPlainText(faqSection.slice(startIdx, endIdx))

    if (question.length >= 6 && answer.length >= 15) {
      items.push({ question, answer })
    }
    if (items.length >= 12) break
  }

  return items
}

export function buildFaqPageJsonLd(items: FaqItem[]) {
  if (items.length === 0) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}
