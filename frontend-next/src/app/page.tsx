'use client'

import { useAuth } from '@/contexts/AuthContext'
import { Login } from '@/components/Login'
import { CheckInForm } from '@/components/CheckInForm'
import { CheckInsList } from '@/components/CheckInsList'
import { Dashboard } from '@/components/Dashboard'

export default function Home() {
  const { isAuthenticated, user, logout } = useAuth()

  if (!isAuthenticated) {
    return <Login />
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mental Health Check-in App</h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              Welcome, {user?.name} ({user?.role})
            </span>
            <button
              onClick={logout}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">Submit Check-In</h2>
            <CheckInForm />
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Dashboard</h2>
            <Dashboard />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Past Check-Ins</h2>
          <CheckInsList />
        </div>
      </div>
    </main>
  )
}