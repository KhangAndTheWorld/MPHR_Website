import type { Metadata } from 'next'
import { ArticleListClient } from '@/components/articles/article-list-client'
import { ContactCta } from '@/components/site/contact-cta'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'

export const metadata: Metadata = {
  title: 'Tin tức nhân sự & hoạt động doanh nghiệp | MPHR',
  description:
    'Chuyên mục tin tức MPHR: cập nhật giải pháp nhân sự, xu hướng BPO, quy định lao động và các hoạt động nổi bật của MPHR.',
}

export default function NewsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ArticleListClient category="news" />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  )
}
