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

export function MDXContent({ source, slug, locale = 'tr' }: MDXContentProps) {

  const components = {
    ...mdxComponents,
    a: createContentLink(locale),
    img: (props: object) => <MDXImage {...props} slug={slug} />
  }

  return (
    <MDXRemote
      source={source}
      components={components}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [
            [
              rehypePrettyCode,
              {
                theme: 'github-dark',
                keepBackground: false,
              },
            ],
          ],
        },
      }}
    />
  )
}
