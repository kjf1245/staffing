'use client'

import { useState } from 'react'

type BookingFormData = {
  name: string
  phone: string
  email: string
  brandUrl: string
  modelsNeeded: string
  hours: string
  budget: string
  attire: string
  jobType: string
  locationType: string
  city: string
  timeline: string
  notes: string
}

const modelsOptions = ['1', '2', '3', '4 – 10', '10+']
const hoursOptions = ['1 – 3', '4 – 6', 'All day', 'Extra days']
const budgetOptions = ['$100 – $500', '$500 – $1,000', '$1,000 – $2,000', '$2,000 – $5,000', '$5,000 – $10,000', '$10,000+']
const attireOptions = ['Casual', 'Business casual', 'Formal / black tie', 'Branded uniform', 'Swimwear', 'Custom']
const jobTypeOptions = ['Brand ambassador', 'Promo model', 'Event host', 'Trade show', 'Product launch', 'Other']
const locationOptions = ['Indoor', 'Outdoor', 'Virtual', 'Both']
const timelineOptions = ['ASAP', 'Within 1 week', 'Within 2 weeks', 'Within a month', 'Flexible']

type PillGroupProps = {
  label: string
  icon: string
  question: string
  name: keyof BookingFormData
  options: string[]
  selected: string
  fullWidth?: boolean
  onChange: (name: keyof BookingFormData, value: string) => void
}

function PillGroup({ label, icon, question, name, options, selected, fullWidth = false, onChange }: PillGroupProps) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 mb-4">
      <p className="text-[11px] font-medium tracking-widest uppercase text-purple-500 mb-3 flex items-center gap-1.5">
        <span>{icon}</span> {label}
      </p>
      <p className="text-[15px] font-medium text-gray-900 dark:text-white mb-4">{question}</p>
      <div className={`flex gap-2 ${fullWidth ? 'flex-col' : 'flex-wrap'}`}>
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(name, option)}
            className={`
              px-4 py-2 rounded-full border text-sm font-medium transition-all duration-150
              ${fullWidth ? 'w-full text-center rounded-lg py-2.5' : ''}
              ${selected === option
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 border-transparent text-white'
                : 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-purple-400 hover:text-purple-500'
              }
            `}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function BookingForm() {
  const [form, setForm] = useState<BookingFormData>({
    name: '',
    phone: '',
    email: '',
    brandUrl: '',
    modelsNeeded: '',
    hours: '',
    budget: '',
    attire: '',
    jobType: '',
    locationType: '',
    city: '',
    timeline: '',
    notes: ''
  })

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handlePillChange = (name: keyof BookingFormData, value: string) => {
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/booking`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center py-20">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-white mb-2">Booking Request Received!</h2>
        <p className="text-gray-400">We'll review your request and get back to you shortly.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4">
      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">

        {/* Header */}
        <div
          className="rounded-2xl p-8 mb-6 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1a0533 0%, #2d0a4e 40%, #1a1a2e 100%)' }}
        >
          {/* Glow accents */}
          <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.4) 0%, transparent 70%)' }} />
          <div className="absolute -bottom-8 left-16 w-36 h-36 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%)' }} />

          <p className="text-[11px] font-medium tracking-widest uppercase text-purple-400 mb-2 relative z-10">
            ✦ Premium talent booking
          </p>
          <h1 className="text-3xl font-bold text-white mb-1 relative z-10">Book Your Event Talent</h1>
          <p className="text-gray-400 text-sm relative z-10">Tell us what you need — we'll handle the rest.</p>
        </div>

        {/* Contact Info */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 mb-4">
          <p className="text-[11px] font-medium tracking-widest uppercase text-purple-500 mb-3">
            👤 Your information
          </p>
          <div className="grid grid-cols-2 gap-3">
            <input
              name="name"
              placeholder="Full name"
              value={form.name}
              onChange={handleChange}
              required
              className="border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-lg px-3 py-2.5 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <input
              name="phone"
              placeholder="Phone number"
              value={form.phone}
              onChange={handleChange}
              required
              className="border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-lg px-3 py-2.5 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <input
              name="email"
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              required
              className="col-span-2 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-lg px-3 py-2.5 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <input
              name="brandUrl"
              placeholder="Brand / company website (optional)"
              value={form.brandUrl}
              onChange={handleChange}
              className="col-span-2 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-lg px-3 py-2.5 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Pill groups */}
        <PillGroup
          label="Models needed"
          icon="👥"
          question="How many models do you need?"
          name="modelsNeeded"
          options={modelsOptions}
          selected={form.modelsNeeded}
          onChange={handlePillChange}
        />

        <PillGroup
          label="Duration"
          icon="🕐"
          question="For how many hours?"
          name="hours"
          options={hoursOptions}
          selected={form.hours}
          onChange={handlePillChange}
        />

        <PillGroup
          label="Budget"
          icon="💰"
          question="What's your budget?"
          name="budget"
          options={budgetOptions}
          selected={form.budget}
          fullWidth
          onChange={handlePillChange}
        />

        <PillGroup
          label="Dress attire"
          icon="👗"
          question="What's the dress code?"
          name="attire"
          options={attireOptions}
          selected={form.attire}
          onChange={handlePillChange}
        />

        <PillGroup
          label="Job type"
          icon="💼"
          question="What type of gig is this?"
          name="jobType"
          options={jobTypeOptions}
          selected={form.jobType}
          onChange={handlePillChange}
        />

        <PillGroup
          label="Location type"
          icon="📍"
          question="Where is the event?"
          name="locationType"
          options={locationOptions}
          selected={form.locationType}
          onChange={handlePillChange}
        />

        {/* City */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 mb-4">
          <p className="text-[11px] font-medium tracking-widest uppercase text-purple-500 mb-3">
            🗺️ City
          </p>
          <input
            name="city"
            placeholder="City, state (e.g. Atlanta, GA)"
            value={form.city}
            onChange={handleChange}
            required
            className="w-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-lg px-3 py-2.5 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        <PillGroup
          label="Timeline"
          icon="📅"
          question="When do you want to get started?"
          name="timeline"
          options={timelineOptions}
          selected={form.timeline}
          onChange={handlePillChange}
        />

        {/* Notes */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 mb-6">
          <p className="text-[11px] font-medium tracking-widest uppercase text-purple-500 mb-3">
            📝 Additional info
          </p>
          <p className="text-[15px] font-medium text-gray-900 dark:text-white mb-3">
            Important details we should know
          </p>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Event details, special requirements, dress specifics, vibe, etc."
            rows={4}
            className="w-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-lg px-3 py-2.5 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-y"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full py-4 rounded-xl text-white font-semibold text-base tracking-wide disabled:opacity-50 transition-opacity hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #db2777 100%)' }}
        >
          {status === 'loading' ? 'Submitting...' : 'Submit Booking Request'}
        </button>

        {status === 'error' && (
          <p className="text-red-400 text-sm text-center mt-3">
            Something went wrong. Please try again.
          </p>
        )}
      </form>
    </div>
  )
}
