'use client'

import { useState } from 'react'
import useSWR from 'swr'
import Link from 'next/link'

interface CheckIn {
  id: number
  userId: number
  mood: number
  notes?: string
  date: string
  user?: {
    id: number
    name: string
    role: string
  }
}

interface ApiResponse {
  data: {
    $values: {
      $values: CheckIn[]
    }
  }
  totalCount: number
  page: number
  pageSize: number
}

const fetcher = (url: string) => fetch(url, {
  headers: {
    'Authorization': 'Basic ' + btoa('manager:password')
  }
}).then(res => res.json())

export function CheckInsList() {
  const [filters, setFilters] = useState({
    userId: '',
    fromDate: '',
    toDate: ''
  })

  type FiltersType = typeof filters

  const buildUrl = () => {
    const params = new URLSearchParams()
    if (filters.userId) params.append('userId', filters.userId)
    if (filters.fromDate) params.append('from', filters.fromDate)
    if (filters.toDate) params.append('to', filters.toDate)
    return `${process.env.NEXT_PUBLIC_API_BASE}/checkins${params.toString() ? '?' + params.toString() : ''}`
  }

  const { data, error, isLoading, mutate } = useSWR<ApiResponse>(buildUrl(), fetcher)

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev: FiltersType) => ({ ...prev, [key]: value }))
  }

  const getMoodText = (mood: number) => {
    const moodMap = {
      1: 'Very Bad',
      2: 'Bad',
      3: 'Okay',
      4: 'Good',
      5: 'Excellent'
    }
    return moodMap[mood as keyof typeof moodMap] || 'Unknown'
  }

  if (isLoading) return <div className="text-center py-8">Loading check-ins...</div>
  if (error) return <div className="text-center py-8 text-red-600">Error loading check-ins</div>

  const checkIns: CheckIn[] = (() => {
    try {
      let values: any = data?.data?.$values

      if (values && typeof values === 'object' && !Array.isArray(values) && values.$values) {
        values = values.$values
      }

      if (Array.isArray(values)) {
        return values as CheckIn[]
      }
      if (values && typeof values === 'object' && Symbol.iterator in values) {
        return Array.from(values) as CheckIn[]
      }
      console.warn('CheckInsList: Expected data.data.$values to be an array or nested structure, received:', values)
      return []
    } catch (error) {
      console.error('CheckInsList: Error processing check-ins data:', error)
      return []
    }
  })()

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="filterUserId" className="block text-sm font-medium text-gray-700">
              User ID
            </label>
            <input
              type="number"
              id="filterUserId"
              value={filters.userId}
              onChange={(e) => handleFilterChange('userId', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              placeholder="Enter user ID"
            />
          </div>

          <div>
            <label htmlFor="fromDate" className="block text-sm font-medium text-gray-700">
              From Date
            </label>
            <input
              type="date"
              id="fromDate"
              value={filters.fromDate}
              onChange={(e) => handleFilterChange('fromDate', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="toDate" className="block text-sm font-medium text-gray-700">
              To Date
            </label>
            <input
              type="date"
              id="toDate"
              value={filters.toDate}
              onChange={(e) => handleFilterChange('toDate', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
        </div>
      </div>
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {checkIns.length === 0 ? (
            <li className="px-6 py-8 text-center text-gray-500">
              No check-ins found matching the filters.
            </li>
          ) : (
            checkIns.map((checkIn: CheckIn) => (
              <li key={checkIn.id} className="px-6 py-4 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-gray-900">
                          {checkIn.user?.name || `User ${checkIn.userId}`}
                        </h4>
                        <p className="text-sm text-gray-500">
                          Mood: {getMoodText(checkIn.mood)} ({checkIn.mood}/5)
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(checkIn.date).toLocaleDateString()}
                        </p>
                        {checkIn.notes && (
                          <p className="text-sm text-gray-600 mt-1">
                            Notes: {checkIn.notes}
                          </p>
                        )}
                      </div>
                      <div className="ml-4">
                        <Link
                          href={`/checkin/${checkIn.id}`}
                          className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                        >
                          View Details →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>

      {data && (
        <div className="text-center text-sm text-gray-500">
          Showing {checkIns.length} of {data.totalCount} check-ins
        </div>
      )}
    </div>
  )
}