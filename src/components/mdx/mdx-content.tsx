import { MDXRemote } from 'next-mdx-remote/rsc'
import rehypePrettyCode from 'rehype-pretty-code'
import remarkGfm from 'remark-gfm'
import { createContentLink, mdxComponents } from './mdx-components'
import { MDXImage } from './mdx-image'

type MDXContentProps = {
  source: string
  slug: string
  /** Language of the page; on English pages links to Turkish pages get their English version. */
  locale?: 'tr' | 'en'
}

function sanitizeMdxSource(source: string): string {
  // Split out fenced code blocks and inline code spans so code examples stay untouched.
  const parts = source.split(/(```[\s\S]*?```|`[^`\n]+`)/g)
  return parts
    .map((part, index) => {
      if (index % 2 === 1) return part
      return part
        .replace(/(?<!<)(https?:\/\/[^\s"'`]*<[^\s"'`>]*>)/g, (url) =>
          url.replace(/</g, '%3C').replace(/>/g, '%3E')
        )
        .replace(/<(?=[0-9=.])/g, '&lt;')
    })
    .join('')
}

export function MDXContent({ source, slug, locale = 'tr' }: MDXContentProps) {
  const components = {
    ...mdxComponents,
    a: createContentLink(locale),
    img: (props: object) => <MDXImage {...props} slug={slug} />
  }

  const safeSource = sanitizeMdxSource(source)

  // Only invoke Shiki/rehype-pretty-code when the article actually contains a fenced code block.
  const hasCodeFence = /```/.test(safeSource)

  return (
    <MDXRemote
      source={safeSource}
      components={components}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: hasCodeFence
            ? [
                [
                  rehypePrettyCode,
                  {
                    theme: 'github-dark',
                    keepBackground: false,
                  },
                ],
              ]
            : [],
        },
      }}
    />
  )
}
