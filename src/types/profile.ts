import type { IconName } from '@/constants/icons'

export interface Metric {
  value: number
  suffix?: string
  decimals?: number
  label?: string
}

export interface Job {
  title: string
  company: string
  type: 'full-time' | 'internship'
  /** ISO month, e.g. "2025-07". */
  start: string
  /** ISO month; leave out for the current role. */
  end?: string
  badge?: string
  bullets: string[]
}

export interface SkillGroup {
  name: string
  icon: IconName
  items: string[]
}

export interface Achievement {
  icon: IconName
  title: string
  detail: string
}
