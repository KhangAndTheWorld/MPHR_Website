'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  RefreshCw,
  Send,
  Wallet,
} from 'lucide-react'
import { CvUpload } from '@/components/careers/cv-upload'
import {
  getEmploymentTypeLabel,
  type JobPosting,
} from '@/lib/jobs-data'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

const copy = {
  vi: {
    breadcrumbHome: 'Trang chủ',
    breadcrumbCareers: 'Tuyển dụng',
    companyName: 'CÔNG TY CỔ PHẦN NGUỒN LỰC MP (MPHR)',
    salary: 'Mức lương',
    area: 'Địa điểm',
    department: 'Phòng ban',
    deadline: 'Thời hạn nộp hồ sơ',
    employmentType: 'Hình thức',
    applyThisJob: 'Ứng tuyển vị trí này',
    workLocationTitle: 'Địa điểm & Thời gian làm việc',
    responsibilitiesTitle: 'Nhiệm vụ',
    requirementsTitle: 'Yêu cầu công việc',
    benefitsTitle: 'Chế độ và các thông tin khác',
    formTitle: 'Nộp đơn ứng tuyển công việc này',
    formSubtitle:
      'Điền đầy đủ thông tin bên dưới và đính kèm CV. Bộ phận Tuyển dụng MPHR sẽ liên hệ với bạn trong thời gian sớm nhất.',
    fullName: 'Họ & tên bạn',
    fullNamePlaceholder: 'Nguyễn Văn A',
    email: 'Địa chỉ email',
    emailPlaceholder: 'email@example.com',
    phone: 'Số điện thoại',
    phonePlaceholder: '09xx xxx xxx',
    dob: 'Ngày tháng năm sinh',
    address: 'Địa chỉ hiện tại (Current Address)',
    addressPlaceholder: 'Quận/Huyện, Tỉnh/Thành phố',
    availability:
      'Sau buổi phỏng vấn, bạn có thể nhận việc trong thời gian sớm nhất được không?',
    availabilityOptions: [
      { value: 'immediate', label: 'Có, có thể nhận việc ngay' },
      { value: '1-2-weeks', label: 'Có thể nhận việc sau 1 - 2 tuần' },
      { value: 'negotiable', label: 'Trao đổi cụ thể khi phỏng vấn' },
    ],
    captchaLabel: 'Mã bảo mật',
    captchaPlaceholder: 'Nhập mã bảo mật bên dưới',
    captchaRefresh: 'Làm mới mã',
    captchaError: 'Mã bảo mật không chính xác. Vui lòng kiểm tra lại.',
    cvRequiredError: 'Vui lòng tải lên file CV của bạn (.pdf, .doc, .docx).',
    submitBtn: 'Nộp đơn ứng tuyển',
    submittingBtn: 'Đang gửi hồ sơ...',
    successTitle: 'Đã tiếp nhận hồ sơ ứng tuyển!',
    successDesc: (name: string, jobTitle: string, fileName: string) =>
      `Cảm ơn ${name} đã ứng tuyển vị trí "${jobTitle}". CV (${fileName}) của bạn đã được ghi nhận. Chuyên viên tuyển dụng MPHR sẽ liên hệ với bạn sớm nhất.`,
    applyAnother: 'Gửi lại / Chỉnh sửa hồ sơ',
    backToList: 'Quay lại danh sách việc làm',
    relatedTitle: 'Công việc liên quan',
    viewAll: 'Xem tất cả',
    applyNow: 'Ứng tuyển ngay',
  },
  en: {
    breadcrumbHome: 'Home',
    breadcrumbCareers: 'Careers',
    companyName: 'MP HUMAN RESOURCES JSC (MPHR)',
    salary: 'Salary',
    area: 'Location',
    department: 'Department',
    deadline: 'Application Deadline',
    employmentType: 'Type',
    applyThisJob: 'Apply for this position',
    workLocationTitle: 'Work Location & Schedule',
    responsibilitiesTitle: 'Key Responsibilities',
    requirementsTitle: 'Job Requirements',
    benefitsTitle: 'Compensation & Benefits',
    formTitle: 'Apply for this position',
    formSubtitle:
      'Complete the form below and attach your CV. Our MPHR recruitment team will reach out shortly.',
    fullName: 'Full Name',
    fullNamePlaceholder: 'John Doe',
    email: 'Email Address',
    emailPlaceholder: 'email@example.com',
    phone: 'Phone Number',
    phonePlaceholder: '+84 9xx xxx xxx',
    dob: 'Date of Birth',
    address: 'Current Address',
    addressPlaceholder: 'District, City',
    availability: 'Can you start working as soon as possible after the interview?',
    availabilityOptions: [
      { value: 'immediate', label: 'Yes, available immediately' },
      { value: '1-2-weeks', label: 'Available within 1 - 2 weeks' },
      { value: 'negotiable', label: 'To be discussed during interview' },
    ],
    captchaLabel: 'Security Code',
    captchaPlaceholder: 'Enter the security code below',
    captchaRefresh: 'Refresh code',
    captchaError: 'Security code does not match. Please try again.',
    cvRequiredError: 'Please upload your CV file (.pdf, .doc, .docx).',
    submitBtn: 'Submit Application',
    submittingBtn: 'Submitting...',
    successTitle: 'Application Received!',
    successDesc: (name: string, jobTitle: string, fileName: string) =>
      `Thank you, ${name}, for applying to "${jobTitle}". Your CV (${fileName}) has been received. Our MPHR recruiter will contact you soon.`,
    applyAnother: 'Submit another application',
    backToList: 'Back to all jobs',
    relatedTitle: 'Related Positions',
    viewAll: 'View all',
    applyNow: 'Apply now',
  },
} as const

function generateCaptcha(length = 5): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let result = ''
  for (let i = 0; i < length; i += 1) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export function JobDetailClient({
  job,
  relatedJobs,
}: {
  job: JobPosting
  relatedJobs: JobPosting[]
}) {
  const { lang } = useLanguage()
  const t = copy[lang]
  const data = job[lang]

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [dob, setDob] = useState('')
  const [address, setAddress] = useState('')
  const [availability, setAvailability] = useState('immediate')
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [cvError, setCvError] = useState<string | null>(null)

  const [captchaCode, setCaptchaCode] = useState('MPHR5')
  const [captchaInput, setCaptchaInput] = useState('')
  const [captchaError, setCaptchaError] = useState<string | null>(null)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string
    fileName: string
  } | null>(null)

  useEffect(() => {
    setCaptchaCode(generateCaptcha())
  }, [])

  const refreshCaptcha = () => {
    setCaptchaCode(generateCaptcha())
    setCaptchaInput('')
    setCaptchaError(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    let hasError = false

    if (!cvFile) {
      setCvError(t.cvRequiredError)
      hasError = true
    } else {
      setCvError(null)
    }

    if (captchaInput.trim().toUpperCase() !== captchaCode) {
      setCaptchaError(t.captchaError)
      hasError = true
    } else {
      setCaptchaError(null)
    }

    if (hasError || !cvFile) return

    setIsSubmitting(true)
    window.setTimeout(() => {
      setIsSubmitting(false)
      setSubmittedInfo({
        name: fullName.trim(),
        fileName: cvFile.name,
      })
    }, 450)
  }

  const resetForm = () => {
    setSubmittedInfo(null)
    setCvFile(null)
    setCaptchaInput('')
    refreshCaptcha()
  }

  return (
    <>
      {/* Header Banner */}
      <section className="border-b border-border bg-primary py-12 text-primary-foreground md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-primary-foreground/75"
          >
            <Link href="/" className="transition-colors hover:text-primary-foreground">
              {t.breadcrumbHome}
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <Link
              href="/tuyen-dung"
              className="transition-colors hover:text-primary-foreground"
            >
              {t.breadcrumbCareers}
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="truncate font-medium text-primary-foreground">
              {data.title}
            </span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wider text-brand uppercase">
                {t.companyName}
              </p>
              <h1 className="mt-2 text-2xl leading-tight font-bold tracking-tight text-balance md:text-4xl">
                {data.title}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-medium">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/12 px-3 py-1.5">
                  <MapPin className="size-3.5 text-brand" aria-hidden="true" />
                  {data.area}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/12 px-3 py-1.5">
                  <Clock className="size-3.5 text-brand" aria-hidden="true" />
                  {getEmploymentTypeLabel(job.employmentType, lang)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/12 px-3 py-1.5">
                  <Wallet className="size-3.5 text-brand" aria-hidden="true" />
                  {data.salary}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/12 px-3 py-1.5">
                  <Calendar className="size-3.5 text-brand" aria-hidden="true" />
                  {t.deadline}: {data.deadline}
                </span>
              </div>
            </div>

            <a
              href="#ung-tuyen"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              {t.applyThisJob}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Main Content + Application Form */}
      <section className="bg-secondary/30 py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12">
          {/* Left: Job Description */}
          <div className="flex flex-col gap-8 lg:col-span-7">
            <div className="rounded-2xl border border-border bg-background p-6 shadow-xs md:p-8">
              <div className="grid gap-4 border-b border-border pb-6 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Wallet className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-muted-foreground">{t.salary}</p>
                    <p className="font-semibold text-primary">{data.salary}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-muted-foreground">{t.area}</p>
                    <p className="font-semibold text-foreground">{data.area}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building2
                    className="mt-0.5 size-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-muted-foreground">{t.department}</p>
                    <p className="font-semibold text-foreground">{data.department}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar
                    className="mt-0.5 size-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-muted-foreground">{t.deadline}</p>
                    <p className="font-semibold text-foreground">{data.deadline}</p>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-foreground">
                {data.summary}
              </p>

              {/* Work Schedule & Address */}
              <div className="mt-8">
                <h2 className="text-lg font-bold text-primary uppercase">
                  {t.workLocationTitle}
                </h2>
                <div className="mt-3 rounded-xl bg-secondary/60 p-4 text-sm leading-relaxed text-foreground">
                  <p className="font-medium">{data.workSchedule}</p>
                  <p className="mt-1 text-muted-foreground">{data.workAddress}</p>
                </div>
              </div>

              {/* Responsibilities */}
              <div className="mt-8">
                <h2 className="text-lg font-bold text-primary uppercase">
                  {t.responsibilitiesTitle}
                </h2>
                <ul className="mt-3 flex flex-col gap-2.5 text-sm leading-relaxed text-foreground">
                  {data.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Requirements */}
              <div className="mt-8">
                <h2 className="text-lg font-bold text-primary uppercase">
                  {t.requirementsTitle}
                </h2>
                <ul className="mt-3 flex flex-col gap-2.5 text-sm leading-relaxed text-foreground">
                  {data.requirements.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div className="mt-8">
                <h2 className="text-lg font-bold text-primary uppercase">
                  {t.benefitsTitle}
                </h2>
                <ul className="mt-3 flex flex-col gap-2.5 text-sm leading-relaxed text-foreground">
                  {data.benefits.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <Link
                href="/tuyen-dung"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-brand"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                {t.backToList}
              </Link>
            </div>
          </div>

          {/* Right: Application Form with Upgraded CV Upload */}
          <div id="ung-tuyen" className="scroll-mt-24 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-background p-6 shadow-sm md:p-7">
              <h2 className="text-xl font-bold text-primary">{t.formTitle}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {t.formSubtitle}
              </p>

              {submittedInfo ? (
                <div className="animate-cv-slide-up mt-6 rounded-xl border border-brand/30 bg-brand-soft/60 p-6 text-center">
                  <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand text-brand-foreground">
                    <CheckCircle2 className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-primary">
                    {t.successTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground">
                    {t.successDesc(
                      submittedInfo.name,
                      data.title,
                      submittedInfo.fileName,
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-5 cursor-pointer rounded-lg border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary"
                  >
                    {t.applyAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="cv-fullname"
                      className="text-sm font-medium text-foreground"
                    >
                      {t.fullName} <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="cv-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.fullNamePlaceholder}
                      className="h-10 rounded-lg border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="cv-email"
                        className="text-sm font-medium text-foreground"
                      >
                        {t.email} <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="cv-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.emailPlaceholder}
                        className="h-10 rounded-lg border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="cv-phone"
                        className="text-sm font-medium text-foreground"
                      >
                        {t.phone} <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="cv-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.phonePlaceholder}
                        className="h-10 rounded-lg border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Date of Birth */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="cv-dob"
                      className="text-sm font-medium text-foreground"
                    >
                      {t.dob} <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="cv-dob"
                      type="date"
                      required
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="h-10 rounded-lg border border-input bg-background px-3.5 text-sm text-foreground focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none"
                    />
                  </div>

                  {/* Current Address */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="cv-address"
                      className="text-sm font-medium text-foreground"
                    >
                      {t.address} <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="cv-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t.addressPlaceholder}
                      className="h-10 rounded-lg border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none"
                    />
                  </div>

                  {/* Availability */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="cv-availability"
                      className="text-sm font-medium text-foreground"
                    >
                      {t.availability} <span className="text-destructive">*</span>
                    </label>
                    <select
                      id="cv-availability"
                      required
                      value={availability}
                      onChange={(e) => setAvailability(e.target.value)}
                      className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none"
                    >
                      {t.availabilityOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Upgraded Animated CV Upload */}
                  <CvUpload
                    value={cvFile}
                    onChange={(file) => {
                      setCvFile(file)
                      if (file) setCvError(null)
                    }}
                    externalError={cvError}
                  />

                  {/* Security Captcha */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="cv-captcha"
                      className="text-sm font-medium text-foreground"
                    >
                      {t.captchaLabel} <span className="text-destructive">*</span>
                    </label>
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-10 min-w-28 items-center justify-center rounded-lg border border-border bg-secondary px-4 font-mono text-base font-bold tracking-[0.25em] text-primary select-none"
                        aria-label={`${t.captchaLabel}: ${captchaCode}`}
                      >
                        {captchaCode}
                      </div>
                      <button
                        type="button"
                        onClick={refreshCaptcha}
                        className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                      >
                        <RefreshCw className="size-3.5" aria-hidden="true" />
                        {t.captchaRefresh}
                      </button>
                    </div>
                    <input
                      id="cv-captcha"
                      type="text"
                      required
                      value={captchaInput}
                      onChange={(e) => {
                        setCaptchaInput(e.target.value)
                        if (captchaError) setCaptchaError(null)
                      }}
                      placeholder={t.captchaPlaceholder}
                      className={cn(
                        'mt-1 h-10 rounded-lg border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:outline-none',
                        captchaError
                          ? 'border-destructive focus:border-destructive focus:ring-destructive/20'
                          : 'border-input focus:border-brand focus:ring-brand/20',
                      )}
                    />
                    {captchaError && (
                      <p className="text-xs font-medium text-destructive">
                        {captchaError}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="size-4" aria-hidden="true" />
                    {isSubmitting ? t.submittingBtn : t.submitBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Jobs */}
      {relatedJobs.length > 0 && (
        <section className="border-t border-border bg-background py-14">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-bold text-primary">{t.relatedTitle}</h2>
              <Link
                href="/tuyen-dung"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
              >
                {t.viewAll}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {relatedJobs.map((rel) => {
                const relData = rel[lang]
                return (
                  <article
                    key={rel.id}
                    className="flex flex-col rounded-2xl border border-border bg-background p-5 transition-all hover:border-brand/60 hover:shadow-sm"
                  >
                    <h3 className="text-base font-bold text-primary">
                      <Link
                        href={`/tuyen-dung/${rel.slug}`}
                        className="hover:text-brand"
                      >
                        {relData.title}
                      </Link>
                    </h3>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3.5 text-brand" aria-hidden="true" />
                        {relData.area}
                      </span>
                      <span>•</span>
                      <span>{getEmploymentTypeLabel(rel.employmentType, lang)}</span>
                    </div>
                    <div className="mt-auto pt-4">
                      <Link
                        href={`/tuyen-dung/${rel.slug}#ung-tuyen`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                      >
                        {t.applyNow}
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
