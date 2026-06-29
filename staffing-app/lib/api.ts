import { InquiryFormData } from '@/types/inquiry'

export async function submitInquiry(data: InquiryFormData) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/inquiry`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })

  if (!res.ok) throw new Error('Failed to submit inquiry')
  return res.json()
}