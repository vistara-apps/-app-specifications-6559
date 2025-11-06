import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('foundit_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, role = 'parent') => {
    // Simulate API call
    const userData = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      role,
      name: role === 'admin' ? 'Admin User' : 'Parent User',
      schoolId: 'school-1'
    }
    
    setUser(userData)
    localStorage.setItem('foundit_user', JSON.stringify(userData))
    return userData
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('foundit_user')
  }

  const sendMagicLink = async (email) => {
    // Simulate sending magic link
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ sent: true })
      }, 1000)
    })
  }

  const value = {
    user,
    login,
    logout,
    sendMagicLink,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}