import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JobDetailClient } from '@/components/careers/job-detail-client'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { getJobBySlug, getOpenJobs } from '@/lib/jobs-data'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getOpenJobs().map((job) => ({ slug: job.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const job = getJobBySlug(slug)
  if (!job) {
    return { title: 'Không tìm thấy vị trí | MPHR' }
  }
  return {
    title: `${job.vi.title} | Tuyển dụng MPHR`,
    description: job.vi.summary,
  }
}

export default async function JobDetailPage({ params }: PageProps) {
  const { slug } = await params
  const job = getJobBySlug(slug)

  if (!job) {
    notFound()
  }

  const relatedJobs = getOpenJobs()
    .filter((item) => item.id !== job.id)
    .slice(0, 3)

  return (
    <>
      <SiteHeader />
      <main>
        <JobDetailClient job={job} relatedJobs={relatedJobs} />
      </main>
      <SiteFooter />
    </>
  )
}
