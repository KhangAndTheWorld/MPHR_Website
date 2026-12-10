import type { Metadata } from 'next'
import { ArticleListClient } from '@/components/articles/article-list-client'
import { ContactCta } from '@/components/site/contact-cta'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'

export const metadata: Metadata = {
  title: 'Blog nhân sự – Kiến thức & Kinh nghiệm HR | MPHR',
  description:
    'Blog nhân sự của MPHR: chia sẻ kiến thức quản trị nguồn nhân lực, tuyển dụng, đào tạo, kỹ năng phỏng vấn và giải pháp HRM360.',
}

export default function HrBlogPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ArticleListClient category="blog" />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  )
}
