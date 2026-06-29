'use client'

import { useState } from 'react'

type BookingFormData = {
  modelsNeeded: string
  hours: string
  budget: string
  attire: string
  jobType: string
  location: string
  city: string
  startDate: string
  name: string
  email: string
  phone: string
  brandUrl: string
  notes: string
}

const modelsOptions = ['1', '2', '3', '4 - 10', '10+']
const hoursOptions = ['1 - 3', '4 - 6', 'All Day', 'Extra Days']
const budgetOptions = ['$100 - $500', '$500 - $1,000', '$1,000 - $2,000', '$2,000 - $5,000', '$5,000 - $10,000', '$10,000+']
const attireOptions = ['Casual', 'Business Casual', 'Formal / Black Tie', 'Branded Uniform', 'Swimwear', 'Custom']
const jobTypeOptions = ['Brand Ambassador', 'Promo Model', 'Event Host', 'Trade Show', 'Product Launch', 'Other']
const locationOptions = ['Indoor', 'Outdoor', 'Virtual', 'Both Indoor & Outdoor']
const startOptions = ['ASAP', 'Within 1 Week', 'Within 2 Weeks', 'Within a Month', 'Flexible']

type RadioGroupProps = {
  label: string
  name: keyof BookingFormData
  options: string[]
  selected: string
  onChange: (name: keyof BookingFormData, value: string) => void
}

function RadioGroup({ label, name, options, selected, onChange }: RadioGroupProps) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="font-medium text-gray-800 mb-1">{label}</legend>
      {options.map((option) => (
        <label key={option} className="flex items-center gap-3 cursor-pointer">
          <input
            type="radio"
            name={name}
            value={option}
            checked={selected === option}
            onChange={() => onChange(name, option)}
            className="accent-blue-600 w-4 h-4"
          />
          <span className="text-gray-700">{option}</span>
        </label>
      ))}
    </fieldset>
  )
}

export default function BookingForm() {
  const [form, setForm] = useState<BookingFormData>({
    modelsNeeded: '',
    hours: '',
    budget: '',
    attire: '',
    jobType: '',
    location: '',
    city: '',
    startDate: '',
    name: '',
    email: '',
    phone: '',
    brandUrl: '',
    notes: ''
  })

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleRadioChange = (name: keyof BookingFormData, value: string) => {
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await fetch('/api/booking', {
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
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-green-600 mb-2">Booking Request Received!</h2>
        <p className="text-gray-600">We'll review your request and get back to you shortly.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8 max-w-2xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold">Book Talent</h1>

      {/* Contact Info */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-gray-700">Your Information</h2>
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          name="brandUrl"
          placeholder="Brand / Company Website (optional)"
          value={form.brandUrl}
          onChange={handleChange}
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <hr />

      <RadioGroup
        label="How many models do you need?"
        name="modelsNeeded"
        options={modelsOptions}
        selected={form.modelsNeeded}
        onChange={handleRadioChange}
      />

      <hr />

      <RadioGroup
        label="For how many hours?"
        name="hours"
        options={hoursOptions}
        selected={form.hours}
        onChange={handleRadioChange}
      />

      <hr />

      <RadioGroup
        label="What's your budget?"
        name="budget"
        options={budgetOptions}
        selected={form.budget}
        onChange={handleRadioChange}
      />

      <hr />

      <RadioGroup
        label="What's the dress attire?"
        name="attire"
        options={attireOptions}
        selected={form.attire}
        onChange={handleRadioChange}
      />

      <hr />

      <RadioGroup
        label="What type of job is this?"
        name="jobType"
        options={jobTypeOptions}
        selected={form.jobType}
        onChange={handleRadioChange}
      />

      <hr />

      <RadioGroup
        label="What's the location type?"
        name="location"
        options={locationOptions}
        selected={form.location}
        onChange={handleRadioChange}
      />

      <hr />

      {/* City */}
      <div className="flex flex-col gap-2">
        <label className="font-medium text-gray-800">What city is the event in?</label>
        <input
          name="city"
          placeholder="e.g. Atlanta, GA"
          value={form.city}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <hr />

      <RadioGroup
        label="When do you want to get started?"
        name="startDate"
        options={startOptions}
        selected={form.startDate}
        onChange={handleRadioChange}
      />

      <hr />

      {/* Notes */}
      <div className="flex flex-col gap-2">
        <label className="font-medium text-gray-800">Important info we should know</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          placeholder="Event details, special requirements, dress code specifics, etc."
          className="border rounded px-3 py-2 h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="bg-blue-600 text-white rounded px-6 py-3 hover:bg-blue-700 disabled:opacity-50 font-medium"
      >
        {status === 'loading' ? 'Submitting...' : 'Submit Booking Request'}
      </button>

      {status === 'error' && (
        <p className="text-red-500 text-sm">Something went wrong. Please try again.</p>
      )}
    </form>
  )
}