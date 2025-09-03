'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type UserRole = 'employee' | 'manager'

export interface User {
  id: number
  name: string
  role: UserRole
}

interface AuthContextType {
  user: User | null
  login: (role: UserRole) => void
  logout: () => void
  isAuthenticated: boolean
  isManager: boolean
  isEmployee: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    //get user in local storage
    const storedUser = localStorage.getItem('checkin-user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Error parsing stored user:', error)
        localStorage.removeItem('checkin-user')
      }
    }
  }, [])

  const login = (role: UserRole) => {
    const mockUser: User = {
      id: role === 'manager' ? 2 : 1,
      name: role === 'manager' ? 'Jane Smith' : 'John Doe',
      role
    }

    setUser(mockUser)
    localStorage.setItem('checkin-user', JSON.stringify(mockUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('checkin-user')
  }

  const value: AuthContextType = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isManager: user?.role === 'manager',
    isEmployee: user?.role === 'employee'
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}