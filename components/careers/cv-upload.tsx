'use client'

import { useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  RefreshCw,
  Trash2,
  UploadCloud,
} from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ACCEPTED_EXTENSIONS = ['.pdf', '.doc', '.docx']
const ACCEPTED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
])

type CvUploadProps = {
  value: File | null
  onChange: (file: File | null) => void
  required?: boolean
  externalError?: string | null
}

const copy = {
  vi: {
    label: 'CV của bạn',
    dropPrompt: 'Kéo thả file CV vào đây hoặc nhấn để chọn file',
    dragOverPrompt: 'Thả file CV của bạn vào đây',
    hint: 'Hỗ trợ .pdf, .doc, .docx (tối đa 5MB)',
    uploading: 'Đang kiểm tra tệp...',
    ready: 'Sẵn sàng gửi',
    changeFile: 'Chọn lại',
    removeFile: 'Xóa file',
    errFormat: 'Định dạng không hợp lệ. Vui lòng chỉ chọn file .pdf, .doc hoặc .docx.',
    errSize: 'Dung lượng file vượt quá 5MB. Vui lòng chọn file nhỏ hơn.',
  },
  en: {
    label: 'Your CV',
    dropPrompt: 'Drag & drop your CV here or click to browse',
    dragOverPrompt: 'Drop your CV file here',
    hint: 'Supports .pdf, .doc, .docx (max 5MB)',
    uploading: 'Verifying file...',
    ready: 'Ready to submit',
    changeFile: 'Replace',
    removeFile: 'Remove file',
    errFormat: 'Invalid file format. Please upload a .pdf, .doc, or .docx file.',
    errSize: 'File size exceeds 5MB. Please choose a smaller file.',
  },
} as const

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(1)} KB`
  const mb = kb / 1024
  return `${mb.toFixed(2)} MB`
}

function getFileExtension(filename: string): string {
  const idx = filename.lastIndexOf('.')
  if (idx === -1) return 'FILE'
  return filename.slice(idx + 1).toUpperCase()
}

function isAcceptedFile(file: File): boolean {
  const lower = file.name.toLowerCase()
  const hasValidExt = ACCEPTED_EXTENSIONS.some((ext) => lower.endsWith(ext))
  if (hasValidExt) return true
  return file.type ? ACCEPTED_MIME_TYPES.has(file.type) : false
}

export function CvUpload({
  value,
  onChange,
  required = true,
  externalError,
}: CvUploadProps) {
  const { lang } = useLanguage()
  const t = copy[lang]

  const inputRef = useRef<HTMLInputElement>(null)
  const dragDepthRef = useRef(0)

  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [shakeKey, setShakeKey] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    if (!value) {
      setProgress(0)
      setIsReady(false)
      return
    }

    setProgress(0)
    setIsReady(false)

    const rafId = window.requestAnimationFrame(() => {
      setProgress(100)
    })

    const timerId = window.setTimeout(() => {
      setIsReady(true)
    }, 520)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(timerId)
    }
  }, [value])

  const triggerError = (message: string) => {
    setError(message)
    setShakeKey((prev) => prev + 1)
  }

  const handleFile = (file: File | undefined) => {
    if (!file) return

    if (!isAcceptedFile(file)) {
      triggerError(t.errFormat)
      onChange(null)
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      triggerError(t.errSize)
      onChange(null)
      return
    }

    setError(null)
    onChange(file)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    handleFile(file)
    // Reset input value so re-selecting the same file still fires onChange
    e.target.value = ''
  }

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    dragDepthRef.current += 1
    setIsDragging(true)
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isDragging) setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1)
    if (dragDepthRef.current === 0) {
      setIsDragging(false)
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    dragDepthRef.current = 0
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    handleFile(file)
  }

  const openPicker = () => {
    inputRef.current?.click()
  }

  const handleRemove = () => {
    setError(null)
    onChange(null)
  }

  const activeError = error ?? externalError ?? null
  const ext = value ? getFileExtension(value.name) : ''
  const isPdf = ext === 'PDF'

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-foreground">
        {t.label}
        {required && <span className="ml-1 text-destructive">*</span>}
      </label>

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={handleInputChange}
        className="sr-only"
        aria-label={t.label}
      />

      {!value ? (
        <div
          key={shakeKey}
          role="button"
          tabIndex={0}
          onClick={openPicker}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              openPicker()
            }
          }}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          aria-invalid={Boolean(activeError)}
          className={cn(
            'group relative flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl px-6 py-8 text-center outline-none transition-all duration-200 focus-visible:ring-3 focus-visible:ring-ring/50',
            activeError
              ? 'animate-cv-shake border-2 border-dashed border-destructive bg-destructive/5'
              : isDragging
                ? 'scale-[1.01] border-2 border-solid border-brand bg-brand-soft/60 shadow-sm'
                : 'border-2 border-dashed border-border bg-secondary/40 hover:border-brand hover:bg-brand-soft/35',
          )}
        >
          <div
            className={cn(
              'flex size-12 items-center justify-center rounded-full transition-all duration-200',
              activeError
                ? 'bg-destructive/10 text-destructive'
                : isDragging
                  ? '-translate-y-1 bg-brand text-brand-foreground shadow-sm'
                  : 'bg-background text-primary shadow-xs group-hover:-translate-y-1 group-hover:bg-brand group-hover:text-brand-foreground',
            )}
          >
            <UploadCloud className="size-6" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-1">
            <p
              className={cn(
                'text-sm font-semibold transition-colors duration-200',
                activeError
                  ? 'text-destructive'
                  : isDragging
                    ? 'text-brand'
                    : 'text-foreground',
              )}
            >
              {isDragging ? t.dragOverPrompt : t.dropPrompt}
            </p>
            <p className="text-xs text-muted-foreground">{t.hint}</p>
          </div>
        </div>
      ) : (
        <div
          className="animate-cv-slide-up rounded-xl border border-border bg-background p-4 shadow-xs"
          aria-live="polite"
        >
          <div className="flex items-start gap-3.5">
            <div
              className={cn(
                'flex size-11 shrink-0 flex-col items-center justify-center rounded-lg border text-[10px] font-bold tracking-wide',
                isPdf
                  ? 'border-destructive/20 bg-destructive/10 text-destructive'
                  : 'border-primary/20 bg-primary/10 text-primary',
              )}
            >
              <FileText className="size-4" aria-hidden="true" />
              <span className="mt-0.5 leading-none">{ext}</span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="truncate text-sm font-semibold text-foreground">
                  {value.name}
                </p>
                {isReady ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand">
                    <CheckCircle2 className="size-3.5" aria-hidden="true" />
                    {t.ready}
                  </span>
                ) : (
                  <span className="text-xs font-medium text-muted-foreground">
                    {t.uploading}
                  </span>
                )}
              </div>

              <p className="mt-0.5 text-xs text-muted-foreground">
                {formatFileSize(value.size)}
              </p>

              {/* Progress bar */}
              <div
                className={cn(
                  'mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-secondary transition-opacity duration-300',
                  isReady ? 'opacity-60' : 'opacity-100',
                )}
              >
                <div
                  className="h-full rounded-full bg-brand transition-[width] duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openPicker}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-primary transition-colors hover:text-brand"
                >
                  <RefreshCw className="size-3.5" aria-hidden="true" />
                  {t.changeFile}
                </button>
                <button
                  type="button"
                  onClick={handleRemove}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-destructive"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                  {t.removeFile}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeError && (
        <p
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-destructive"
        >
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          {activeError}
        </p>
      )}
    </div>
  )
}
