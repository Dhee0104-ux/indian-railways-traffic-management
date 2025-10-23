"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  LayoutDashboard, 
  Map, 
  Activity, 
  Brain, 
  BarChart3, 
  Play, 
  Users, 
  Settings, 
  LogOut,
  Bell,
  Search,
  Filter,
  TrendingUp,
  AlertTriangle,
  Train,
  Clock,
  Zap,
  Shield
} from 'lucide-react'

interface User {
  id: string
  email: string
  name: string
  role: 'ADMIN' | 'CONTROLLER' | 'OPERATOR' | 'VIEWER'
  section?: string
}

interface DashboardOverviewProps {
  user: User
  onLogout: () => void
  onNavigate: (page: string) => void
}

export default function DashboardOverview({ user, onLogout, onNavigate }: DashboardOverviewProps) {
  const [systemStats, setSystemStats] = useState({
    totalTrains: 156,
    activeTrains: 142,
    delayedTrains: 12,
    cancelledTrains: 2,
    punctuality: 91.0,
    utilization: 78.3,
    alerts: 3,
    aiRecommendations: 5
  })

  const [recentAlerts, setRecentAlerts] = useState([
    {
      id: '1',
      type: 'DELAY',
      severity: 'HIGH',
      title: 'Train 12259 Delayed',
      description: 'Duronto Express running 25 minutes behind schedule',
      timestamp: '2 minutes ago'
    },
    {
      id: '2',
      type: 'MAINTENANCE',
      severity: 'MEDIUM',
      title: 'Track Maintenance',
      description: 'Agra-Mathura branch line under maintenance',
      timestamp: '15 minutes ago'
    },
    {
      id: '3',
      type: 'WEATHER',
      severity: 'LOW',
      title: 'Weather Alert',
      description: 'Light rain expected in Delhi-Agra sector',
      timestamp: '30 minutes ago'
    }
  ])

  const [quickActions, setQuickActions] = useState([
    { id: '1', title: 'View Live Trains', icon: Train, description: 'Monitor real-time train positions', page: 'monitoring' },
    { id: '2', title: 'Track Network', icon: Map, description: 'Visualize railway network status', page: 'visualization' },
    { id: '3', title: 'AI Recommendations', icon: Brain, description: 'Get intelligent optimization suggestions', page: 'decisions' },
    { id: '4', title: 'Run Simulation', icon: Play, description: 'Test what-if scenarios', page: 'simulation' },
    { id: '5', title: 'Performance', icon: BarChart3, description: 'View KPIs and analytics', page: 'performance' },
    { id: '6', title: 'System Settings', icon: Settings, description: 'Configure system parameters', page: 'settings' }
  ])

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'bg-red-100 text-red-800'
      case 'CONTROLLER': return 'bg-blue-100 text-blue-800'
      case 'OPERATOR': return 'bg-green-100 text-green-800'
      case 'VIEWER': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return 'bg-red-100 text-red-800 border-red-200'
      case 'HIGH': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'LOW': return 'bg-blue-100 text-blue-800 border-blue-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Train className="w-8 h-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Indian Railways Control System</h1>
                <p className="text-sm text-gray-600">Intelligent Traffic Management</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">{user.name}</div>
                <div className="text-xs text-gray-600">{user.section}</div>
              </div>
              <Badge className={getRoleColor(user.role)}>
                {user.role}
              </Badge>
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={onLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Welcome back, {user.name}</h2>
          <p className="text-gray-600">Here's what's happening in your railway network today.</p>
        </div>

        {/* System Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Trains</CardTitle>
              <Train className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.totalTrains}</div>
              <p className="text-xs text-muted-foreground">
                {systemStats.activeTrains} active, {systemStats.delayedTrains} delayed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Punctuality</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.punctuality}%</div>
              <p className="text-xs text-muted-foreground">
                +2.3% from yesterday
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Track Utilization</CardTitle>
              <Map className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.utilization}%</div>
              <p className="text-xs text-muted-foreground">
                Optimal range: 75-85%
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.alerts}</div>
              <p className="text-xs text-muted-foreground">
                {systemStats.aiRecommendations} AI recommendations pending
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Access key system features and tools
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quickActions.map((action) => (
                    <button
                      key={action.id}
                      onClick={() => onNavigate(action.page)}
                      className="p-4 border rounded-lg hover:bg-gray-50 transition-colors text-left"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <action.icon className="w-5 h-5 text-blue-600" />
                        <h3 className="font-semibold">{action.title}</h3>
                      </div>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Alerts */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Recent Alerts</CardTitle>
                <CardDescription>
                  Latest system notifications and warnings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentAlerts.map((alert) => (
                    <div key={alert.id} className="p-3 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-sm">{alert.title}</h4>
                        <Badge className={getSeverityColor(alert.severity)}>
                          {alert.severity}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{alert.description}</p>
                      <p className="text-xs text-gray-500">{alert.timestamp}</p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Alerts
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* System Status */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>System Status</CardTitle>
            <CardDescription>
              Overall system health and performance indicators
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Network Status
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Connectivity</span>
                    <Badge className="bg-green-100 text-green-800">Online</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Latency</span>
                    <span>12ms</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Controllers Active</span>
                    <span>24/28</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold flex items-center gap-2">
                  <Brain className="w-4 h-4" />
                  AI System
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Status</span>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Recommendations</span>
                    <span>5 pending</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Acceptance Rate</span>
                    <span>87%</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Security
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Authentication</span>
                    <Badge className="bg-green-100 text-green-800">Secure</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Active Sessions</span>
                    <span>156</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Last Audit</span>
                    <span>2 hours ago</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}