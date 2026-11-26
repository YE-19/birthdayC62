import giftData from '@/lib/giftData'
import GiftClient from '@/components/GiftClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'A Little Something For Omar ♡',
  description: 'A heartfelt message for Omar',
}

export default function Home() {
  const data = giftData.omar || giftData.aya
  return <GiftClient data={data} />
}
