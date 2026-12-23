import type { Metadata } from 'next'
import Journey from './journey'

export const metadata: Metadata = {
  title: 'TEDxSJEC — Rethinking Tomorrow',
  description: 'An independently organized TEDx event at SJEC. Twelve speakers, five performances and one stage.',
}

export default function Page() {
  return <Journey />
}
