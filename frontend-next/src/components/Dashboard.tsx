'use client'

import useSWR from 'swr'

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
    [key: string]: any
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

export function Dashboard() {
  const { data, error, isLoading } = useSWR<ApiResponse>(`${process.env.NEXT_PUBLIC_API_BASE}/checkins?pageSize=1000`, fetcher)

  if (isLoading) return <div className="text-center py-4">Loading dashboard...</div>
  if (error) return <div className="text-center py-4 text-red-600">Error loading dashboard</div>
  if (!data) return <div className="text-center py-4">No data available</div>

  const checkIns: CheckIn[] = (() => {
    try {
      let values: any = data?.data?.$values

      if (values && typeof values === 'object' && !Array.isArray(values) && values.$values) {
        values = values.$values
      }

      if (Array.isArray(values)) {
        return values as CheckIn[]
      }
      //handle the values object
      if (values && typeof values === 'object' && Symbol.iterator in values) {
        return Array.from(values) as CheckIn[]
      }
      console.warn('Dashboard: Expected data.data.$values to be an array or nested structure, received:', values)
      return []
    } catch (error) {
      console.error('Dashboard: Error processing check-ins data:', error)
      return []
    }
  })()

  const totalCheckIns = data.totalCount

  const allCheckIns = new Map<number, CheckIn>()
  checkIns.forEach((checkIn: CheckIn) => {
    if (checkIn.user?.checkIns?.$values && Array.isArray(checkIn.user.checkIns.$values)) {
      checkIn.user.checkIns.$values.forEach((ci: CheckIn) => {
        allCheckIns.set(ci.id, ci)
      })
    } else {
      allCheckIns.set(checkIn.id, checkIn)
    }
  })
  const uniqueCheckIns = Array.from(allCheckIns.values())
//this is for computation of mood
  const avgMood = uniqueCheckIns.length > 0
    ? uniqueCheckIns.reduce((sum: number, checkIn: CheckIn) => sum + checkIn.mood, 0) / uniqueCheckIns.length
    : 0

  const moodCounts = uniqueCheckIns.reduce((acc: Record<number, number>, checkIn: CheckIn) => {
    acc[checkIn.mood] = (acc[checkIn.mood] || 0) + 1
    return acc
  }, {} as Record<number, number>)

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

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Average Mood</h3>
          <p className="text-3xl font-bold text-indigo-600">{avgMood.toFixed(1)}/5</p>
          <p className="text-sm text-gray-500 mt-1">Based on {totalCheckIns} check-ins</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Total Check-Ins</h3>
          <p className="text-3xl font-bold text-green-600">{totalCheckIns}</p>
          <p className="text-sm text-gray-500 mt-1">All users combined</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Mood Distribution</h3>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map(mood => (
            <div key={mood} className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                {mood} - {getMoodText(mood)}
              </span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full"
                    style={{
                      width: `${uniqueCheckIns.length > 0 ? (moodCounts[mood] || 0) / uniqueCheckIns.length * 100 : 0}%`
                    }}
                  ></div>
                </div>
                <span className="text-sm text-gray-500 w-8 text-right">
                  {moodCounts[mood] || 0}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}