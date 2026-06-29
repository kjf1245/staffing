'use client'

import { useState } from 'react'

type InquiryFormData = {
  name: string
  email: string
  phone: string
  jobType: string
  availability: string
  experience: string
  notes: string
}

const jobTypes = ['Full Time', 'Part Time', 'Contract', 'Temporary']
const availabilityOptions = ['Immediately', '2 Weeks', '1 Month', 'Flexible']
const experienceOptions = ['0 - 1 years', '1 - 3 years', '3 - 5 years', '5 - 10 years', '10+ years']

type RadioGroupProps = {
  label: string
  name: keyof InquiryFormData
  options: string[]
  selected: string
  onChange: (name: keyof InquiryFormData, value: string) => void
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

export default function InquiryForm() {
  const [form, setForm] = useState<InquiryFormData>({
    name: '',
    email: '',
    phone: '',
    jobType: '',
    availability: '',
    experience: '',
    notes: ''
  })

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleRadioChange = (name: keyof InquiryFormData, value: string) => {
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      // swap this URL for your Spring Boot API later
      await fetch('/api/inquiry', {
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
        <h2 className="text-2xl font-bold text-green-600 mb-2">Thank you!</h2>
        <p className="text-gray-600">We'll be in touch soon.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8 max-w-2xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold">Join Our Talent Network</h1>

      {/* Basic Info */}
      <div className="flex flex-col gap-4">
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
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <hr />

      <RadioGroup
        label="What type of work are you looking for?"
        name="jobType"
        options={jobTypes}
        selected={form.jobType}
        onChange={handleRadioChange}
      />

      <hr />

      <RadioGroup
        label="When are you available to start?"
        name="availability"
        options={availabilityOptions}
        selected={form.availability}
        onChange={handleRadioChange}
      />

      <hr />

      <RadioGroup
        label="Years of experience?"
        name="experience"
        options={experienceOptions}
        selected={form.experience}
        onChange={handleRadioChange}
      />

      <hr />

      <div className="flex flex-col gap-2">
        <label className="font-medium text-gray-800">Anything else you'd like us to know?</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          placeholder="Optional..."
          className="border rounded px-3 py-2 h-28 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="bg-blue-600 text-white rounded px-6 py-3 hover:bg-blue-700 disabled:opacity-50 font-medium"
      >
        {status === 'loading' ? 'Submitting...' : 'Submit Inquiry'}
      </button>

      {status === 'error' && (
        <p className="text-red-500 text-sm">Something went wrong. Please try again.</p>
      )}
    </form>
  )
}