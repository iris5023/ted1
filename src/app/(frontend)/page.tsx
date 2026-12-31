import type { Metadata } from 'next'
import Journey from './journey'

export const metadata: Metadata = {
  title: 'TEDxSJEC — The Unbroken Frame',
  description: 'An independently organized TEDx event at SJEC. (no.of speakers) speakers, (no.of performances) performances and (no.of stages) stage.',
}

export default function Page() {
  return <Journey />
}
