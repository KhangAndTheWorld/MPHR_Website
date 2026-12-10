import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleDetailClient } from '@/components/articles/article-detail-client'
import { ContactCta } from '@/components/site/contact-cta'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { getArticleBySlug, getArticlesByCategory } from '@/lib/articles-data'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getArticlesByCategory('news').map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug('news', slug)
  if (!article) {
    return { title: 'Không tìm thấy tin tức | MPHR' }
  }
  return {
    title: `${article.vi.title} | Tin tức MPHR`,
    description: article.vi.summary,
  }
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params
  const article = getArticleBySlug('news', slug)

  if (!article) {
    notFound()
  }

  const relatedArticles = getArticlesByCategory('news')
    .filter((item) => item.id !== article.id)
    .slice(0, 4)

  return (
    <>
      <SiteHeader />
      <main>
        <ArticleDetailClient article={article} relatedArticles={relatedArticles} />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  )
}
