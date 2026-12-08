'use client'

import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { ServiceTimeline } from './service-timeline'

export function RecruitmentProcess() {
  const { recruitmentSteps } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].recruitmentSections

  return (
    <ServiceTimeline
      id="quy-trinh"
      titleId="recruitment-process-title"
      eyebrow={t.processEyebrow}
      title={t.processTitle}
      description={t.processDescription}
      steps={recruitmentSteps}
    />
  )
}
