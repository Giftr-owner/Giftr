import type { Metadata } from 'next'
import { GiftFinder } from '@/components/giftr/gift-finder'

export const metadata: Metadata = {
  title: 'Find the perfect gift — Giftr',
  description: 'Answer a few quick questions and Giftr will suggest thoughtful, personal gift ideas.',
}

export default function FindPage() {
  return <GiftFinder />
}
