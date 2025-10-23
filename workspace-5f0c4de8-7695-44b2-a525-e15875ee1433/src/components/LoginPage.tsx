"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Train, Shield, User, Lock, Eye, EyeOff, AlertTriangle } from 'lucide-react'

interface User {
  id: string
  email: string
  name: string
  role: 'ADMIN' | 'CONTROLLER' | 'OPERATOR' | 'VIEWER'
  section?: string
}

interface LoginProps {
  onLogin: (user: User) => void
}

export default function LoginPage({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Mock authentication
      const users: User[] = [
        {
          id: '1',
          email: 'admin@railways.gov.in',
          name: 'Adithyasree',
          role: 'ADMIN',
          section: 'National Control Center'
        },
        {
          id: '2',
          email: 'controller@railways.gov.in',
          name: 'Priya Sharma',
          role: 'CONTROLLER',
          section: 'Delhi-Agra Section'
        },
        {
          id: '3',
          email: 'operator@railways.gov.in',
          name: 'Amit Patel',
          role: 'OPERATOR',
          section: 'Mumbai-Pune Section'
        },
        {
          id: '4',
          email: 'viewer@railways.gov.in',
          name: 'Sunita Reddy',
          role: 'VIEWER',
          section: 'Chennai-Bangalore Section'
        }
      ]

      const user = users.find(u => u.email === email && password === 'password123')
      
      if (user) {
        onLogin(user)
      } else {
        setError('Invalid email or password')
      }
    } catch (err) {
      setError('Login failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'bg-red-100 text-red-800'
      case 'CONTROLLER': return 'bg-blue-100 text-blue-800'
      case 'OPERATOR': return 'bg-green-100 text-green-800'
      case 'VIEWER': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Train className="w-12 h-12 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Indian Railways</h1>
          <p className="text-gray-600">Intelligent Train Traffic Management System</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Sign In
            </CardTitle>
            <CardDescription>
              Enter your credentials to access the control system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <div className="mt-6">
              <Tabs defaultValue="demo" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="demo">Demo Accounts</TabsTrigger>
                  <TabsTrigger value="help">Help</TabsTrigger>
                </TabsList>
                
                <TabsContent value="demo" className="space-y-2">
                  <p className="text-sm text-gray-600 mb-3">Use any of these demo accounts:</p>
                  {[
                    { email: 'admin@railways.gov.in', role: 'ADMIN', section: 'National Control Center' },
                    { email: 'controller@railways.gov.in', role: 'CONTROLLER', section: 'Delhi-Agra Section' },
                    { email: 'operator@railways.gov.in', role: 'OPERATOR', section: 'Mumbai-Pune Section' },
                    { email: 'viewer@railways.gov.in', role: 'VIEWER', section: 'Chennai-Bangalore Section' }
                  ].map((account, index) => (
                    <div key={index} className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <div className="text-sm font-medium">{account.email}</div>
                        <div className="text-xs text-gray-600">{account.section}</div>
                      </div>
                      <Badge className={getRoleColor(account.role)}>
                        {account.role}
                      </Badge>
                    </div>
                  ))}
                  <p className="text-xs text-gray-500 mt-2">Password: password123</p>
                </TabsContent>
                
                <TabsContent value="help" className="space-y-2">
                  <div className="text-sm text-gray-600 space-y-2">
                    <p><strong>System Requirements:</strong></p>
                    <ul className="list-disc list-inside space-y-1 text-xs">
                      <li>Modern web browser (Chrome, Firefox, Safari, Edge)</li>
                      <li>Stable internet connection</li>
                      <li>Screen resolution 1024x768 or higher</li>
                    </ul>
                    <p><strong>Support:</strong></p>
                    <p className="text-xs">For technical support, contact the IT Help Desk at extension 1234 or email support@railways.gov.in</p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6 text-xs text-gray-500">
          <p>© 2024 Indian Railways. Unauthorized access is prohibited.</p>
          <p className="mt-1">This system is for authorized personnel only.</p>
        </div>
      </div>
    </div>
  )
}