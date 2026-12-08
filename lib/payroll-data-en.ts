import {
  Building2,
  Calculator,
  Clock,
  FileSignature,
  Globe2,
  HandCoins,
  Handshake,
  Lightbulb,
  Receipt,
  Rocket,
  ShieldCheck,
  ShieldPlus,
  Store,
  Target,
} from 'lucide-react'
import type {
  Audience,
  Benefit,
  CycleMilestone,
  PayrollPackage,
  ProcessStep,
} from './payroll-data'

export const payrollTocEn = [
  { id: 'goi-dich-vu', label: 'Payroll Service Packages' },
  { id: 'gia-tri', label: 'What Do Clients Receive?' },
  { id: 'doi-tuong', label: 'Who Should Use This?' },
  { id: 'quy-trinh', label: 'Payroll Outsourcing Process' },
  { id: 'bai-viet', label: 'Recommended Articles' },
]

export const payrollPackagesEn: PayrollPackage[] = [
  {
    icon: FileSignature,
    title: 'Labor Management',
    description: 'Labor contracts and HR policies.',
    scope: [
      'Drafting & managing labor contracts',
      'Internal rules & HR policies',
    ],
  },
  {
    icon: Calculator,
    title: 'Payroll Management',
    description: 'Calculating and paying salaries, bonuses, and allowances.',
    scope: ['Payroll & payslips', 'Bank salary disbursement'],
  },
  {
    icon: Receipt,
    title: 'Personal Income Tax (PIT)',
    description: 'PIT dossiers, procedures, reporting, and finalization.',
    scope: ['Periodic tax declaration', 'Year-end tax finalization'],
  },
  {
    icon: ShieldPlus,
    title: 'Insurance Management',
    description:
      'Headcount registration, payment dossiers, and insurance benefit claims.',
    scope: [
      'Social insurance book finalization, payment & merging',
      'Sick leave & maternity benefits',
    ],
  },
]

export const payrollBenefitsEn: Benefit[] = [
  {
    icon: HandCoins,
    title: 'Cost Optimization',
    description:
      'Reasonable fees per package, flexibly tailored to your business’s actual needs.',
  },
  {
    icon: Clock,
    title: 'Time Savings',
    description:
      'Minimize administrative burdens so your team can focus on core business operations.',
  },
  {
    icon: ShieldCheck,
    title: 'Accuracy & Confidentiality',
    description:
      'Fast, accurate processing with strict data security and full legal compliance.',
  },
  {
    icon: Target,
    title: 'Higher Efficiency',
    description:
      'Standardized workflows keep your HR operations smooth, transparent, and scalable.',
  },
  {
    icon: Lightbulb,
    title: 'Free Consultation',
    description:
      'Complimentary advisory on suitable compensation and HR solutions.',
  },
  {
    icon: Handshake,
    title: 'Dedicated Support',
    description:
      'A dedicated account point of contact supporting you throughout the contract lifecycle.',
  },
]

export const payrollAudiencesEn: Audience[] = [
  {
    icon: Rocket,
    title: 'Startups & New Businesses',
    description: 'Limited experience in HR and payroll administration.',
  },
  {
    icon: Store,
    title: 'SMEs',
    description: 'No need to maintain an in-house HR & payroll department.',
  },
  {
    icon: Building2,
    title: 'Large Enterprises',
    description:
      'Large headcount requiring standardized and automated operations.',
  },
  {
    icon: Globe2,
    title: 'FDI Enterprises',
    description:
      'Foreign-invested companies needing deep expertise in Vietnamese labor law.',
  },
]

export const payrollStepsEn: ProcessStep[] = [
  {
    title: 'Receive Request',
    description:
      'Clients explore MPHR services and submit a consultation request.',
  },
  {
    title: 'Propose Solution',
    description:
      'MPHR responds within 24 hours and discusses a detailed plan within 2–3 days.',
  },
  {
    title: 'Sign Contract',
    description:
      'Both parties sign the service contract and arrange performance guarantees.',
  },
  {
    title: 'Activate Service',
    description:
      'Hand over data, assign dedicated contacts, and commence contract execution.',
  },
  {
    title: 'Complete HR Dossiers',
    description:
      'Finalize employee records, sign labor contracts, and complete insurance registration.',
  },
  {
    title: 'Reconciliation & Payment',
    description:
      'Clients verify monthly figures and settle service fees on schedule.',
  },
]

export const monthlyCycleEn: CycleMilestone[] = [
  {
    start: 1,
    end: 2,
    title: 'Timesheets & KPI',
    description: 'Finalize attendance timesheets and KPI reports.',
  },
  {
    start: 3,
    end: 5,
    title: 'Payroll & Verification',
    description:
      'Complete payroll calculations, policies, and confirm figures with the client.',
  },
  {
    start: 9,
    end: 10,
    title: 'Salary & Benefits Disbursement',
    description:
      'Disburse salaries, issue payslips, process maternity/sick leave, and remit statutory contributions.',
  },
]

export const relatedArticlesEn = [
  'Professional end-to-end payroll calculation and management services',
  'The most complete guide to calculating 13th-month salary for employees',
  'What is Gross & Net salary? How to convert Gross to Net accurately',
  'What is a basic salary coefficient? How to calculate coefficient-based pay',
  'What is piece-rate / lump-sum pay? Complete guide for employees',
]
