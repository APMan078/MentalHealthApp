'use client'

import { useState } from 'react'

interface CheckInFormData {
  mood: number
  notes: string
  userId: number
}

export function CheckInForm() {
  const [formData, setFormData] = useState<CheckInFormData>({
    mood: 3,
    notes: '',
    userId: 1
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/checkins`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Basic ' + btoa('employee:password')
        },
        body: JSON.stringify({
          ...formData,
          date: new Date().toISOString()
        })
      })

      if (response.ok) {
        alert('Check-in submitted successfully!')
        setFormData({ mood: 3, notes: '', userId: 1 })
      } else {
        alert('Failed to submit check-in')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to submit check-in')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="userId" className="block text-sm font-medium text-gray-700">
          User ID
        </label>
        <input
          type="number"
          id="userId"
          value={formData.userId}
          onChange={(e) => setFormData(prev => ({ ...prev, userId: parseInt(e.target.value) }))}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          required
        />
      </div>

      <div>
        <label htmlFor="mood" className="block text-sm font-medium text-gray-700">
          Mood (1-5)
        </label>
        <select
          id="mood"
          value={formData.mood}
          onChange={(e) => setFormData(prev => ({ ...prev, mood: parseInt(e.target.value) }))}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        >
          <option value={1}>1 - Very Bad</option>
          <option value={2}>2 - Bad</option>
          <option value={3}>3 - Okay</option>
          <option value={4}>4 - Good</option>
          <option value={5}>5 - Excellent</option>
        </select>
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
          Notes (Optional)
        </label>
        <textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
          rows={3}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          placeholder="How are you feeling today?"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Check-In'}
      </button>
    </form>
  )
}