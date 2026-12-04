import { MDXContent } from '@/components/mdx/mdx-content'
import { TableOfContents } from '@/components/ui/table-of-contents'
import { extractHeadings } from '@/lib/markdown/extract-headings'

interface LegalDocumentProps {
  content: string
  slug: string
}

// Yasal metinleri sunucuda çizer; böylece H1 ve tüm metin ilk HTML'de yer alır.
// Görünüm, önceki istemci tarafı MarkdownPreview düzeniyle aynıdır.
export function LegalDocument({ content, slug }: LegalDocumentProps) {
  const headings = extractHeadings(content)

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Table of Contents - Left Sidebar */}
            <aside className="lg:col-span-3 pt-20">
              <TableOfContents headings={headings} />
            </aside>

            {/* Main Article Content */}
            <article className="lg:col-span-9">
              <MDXContent source={content} slug={slug} />
            </article>
          </div>
        </div>
      </div>
    </div>
  )
}
