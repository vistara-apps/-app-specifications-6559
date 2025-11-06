import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Mail, Lock, ArrowRight, CheckCircle } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const LoginPage = () => {
  const { login, sendMagicLink } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)
  const [useMagicLink, setUseMagicLink] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [magicLinkSent, setMagicLinkSent] = useState(false)

  const from = location.state?.from?.pathname || '/'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      if (useMagicLink && !isAdmin) {
        await sendMagicLink(email)
        setMagicLinkSent(true)
        // Simulate magic link click after 2 seconds for demo
        setTimeout(async () => {
          await login(email, 'parent')
          navigate(from, { replace: true })
        }, 2000)
      } else {
        await login(email, isAdmin ? 'admin' : 'parent')
        navigate(from, { replace: true })
      }
    } catch (error) {
      console.error('Login failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (magicLinkSent) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="text-center">
            <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-text-primary mb-4">Check Your Email</h2>
            <p className="text-text-secondary mb-6">
              We've sent a magic link to <strong>{email}</strong>. 
              Click the link to sign in instantly.
            </p>
            <div className="bg-bg p-4 rounded-lg">
              <p className="text-sm text-text-muted">
                For demo purposes, you'll be automatically logged in in a few seconds...
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Welcome to FoundIt</h1>
          <p className="text-text-secondary">
            Sign in to claim lost items or manage the lost and found
          </p>
        </div>

        <div className="bg-surface rounded-lg shadow-card p-6">
          {/* Role Toggle */}
          <div className="flex bg-bg rounded-lg p-1 mb-6">
            <button
              type="button"
              onClick={() => {
                setIsAdmin(false)
                setUseMagicLink(true)
              }}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                !isAdmin
                  ? 'bg-surface text-primary shadow-sm'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              Parent
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAdmin(true)
                setUseMagicLink(false)
              }}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                isAdmin
                  ? 'bg-surface text-primary shadow-sm'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              Admin
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="input-field pl-10"
                  required
                />
              </div>
            </div>

            {isAdmin && (
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>
            )}

            {!isAdmin && (
              <div className="bg-bg p-4 rounded-lg">
                <h4 className="font-medium text-text-primary mb-2">Magic Link Sign In</h4>
                <p className="text-sm text-text-secondary">
                  We'll send you a secure link to sign in instantly. No password required!
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || !email || (isAdmin && !password)}
              className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  {useMagicLink && !isAdmin ? 'Send Magic Link' : 'Sign In'}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-text-muted">
              {isAdmin ? (
                <>
                  Need help? Contact your system administrator
                </>
              ) : (
                <>
                  First time here? No account needed - just enter your email to get started
                </>
              )}
            </p>
          </div>
        </div>

        {/* Demo Credentials */}
        <div className="mt-6 bg-accent/10 border border-accent/20 rounded-lg p-4">
          <h4 className="font-medium text-text-primary mb-2">Demo Credentials</h4>
          <div className="text-sm space-y-1">
            <p><strong>Parent:</strong> Any email (magic link demo)</p>
            <p><strong>Admin:</strong> admin@school.edu / any password</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage