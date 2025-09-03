'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'

export function Login() {
  const [selectedRole, setSelectedRole] = useState<'employee' | 'manager'>('employee')
  const { login } = useAuth()

  const handleLogin = () => {
    login(selectedRole)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          CheckIn App
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Sign in to access your dashboard
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Select your role
              </label>
              <div className="mt-2 space-y-3">
                <div className="flex items-center">
                  <input
                    id="employee"
                    name="role"
                    type="radio"
                    value="employee"
                    checked={selectedRole === 'employee'}
                    onChange={(e) => setSelectedRole(e.target.value as 'employee')}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                  />
                  <label htmlFor="employee" className="ml-3 block text-sm font-medium text-gray-700">
                    Employee - Can submit check-ins
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    id="manager"
                    name="role"
                    type="radio"
                    value="manager"
                    checked={selectedRole === 'manager'}
                    onChange={(e) => setSelectedRole(e.target.value as 'manager')}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                  />
                  <label htmlFor="manager" className="ml-3 block text-sm font-medium text-gray-700">
                    Manager - Can view all check-ins and dashboard
                  </label>
                </div>
              </div>
            </div>

            <div>
              <button
                onClick={handleLogin}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}