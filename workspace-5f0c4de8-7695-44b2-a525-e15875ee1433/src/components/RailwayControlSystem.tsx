"use client"

import { useState } from 'react'
import DashboardOverview from '@/components/DashboardOverview'
import RealTimeMonitoring from '@/components/RealTimeMonitoringStatic'
import TrackVisualization from '@/components/TrackVisualizationSimple'
import DecisionSupportSystem from '@/components/DecisionSupportSystem'
import ScenarioAnalysis from '@/components/ScenarioAnalysis'
import PerformanceDashboard from '@/components/PerformanceDashboard'
import LoginPage from '@/components/LoginPage'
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
  Train
} from 'lucide-react'

interface User {
  id: string
  email: string
  name: string
  role: 'ADMIN' | 'CONTROLLER' | 'OPERATOR' | 'VIEWER'
  section?: string
}

export default function RailwayControlSystem() {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [currentPage, setCurrentPage] = useState('dashboard')

  const handleLogin = (user: User) => {
    setCurrentUser(user)
    setCurrentPage('dashboard')
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setCurrentPage('dashboard')
  }

  const handleNavigate = (page: string) => {
    setCurrentPage(page)
  }

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardOverview user={currentUser} onLogout={handleLogout} onNavigate={handleNavigate} />
      case 'monitoring':
        return <RealTimeMonitoring />
      case 'visualization':
        return <TrackVisualization />
      case 'decisions':
        return <DecisionSupportSystem />
      case 'simulation':
        return <ScenarioAnalysis />
      case 'performance':
        return <PerformanceDashboard />
      default:
        return <DashboardOverview user={currentUser} onLogout={handleLogout} onNavigate={handleNavigate} />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Sidebar - Only show on sub-pages */}
      {currentPage !== 'dashboard' && (
        <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg">
          <div className="flex items-center justify-center h-16 border-b">
            <Train className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <h1 className="text-lg font-bold text-gray-900">Railway Control</h1>
              <p className="text-xs text-gray-600">Management System</p>
            </div>
          </div>
          
          <nav className="mt-8 px-4">
            <div className="space-y-2">
              <button
                onClick={() => handleNavigate('dashboard')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                  currentPage === 'dashboard' ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-100'
                }`}
              >
                <LayoutDashboard className="w-5 h-5" />
                <span>Dashboard</span>
              </button>
              
              <button
                onClick={() => handleNavigate('monitoring')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                  currentPage === 'monitoring' ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-100'
                }`}
              >
                <Activity className="w-5 h-5" />
                <span>Live Monitoring</span>
              </button>
              
              <button
                onClick={() => handleNavigate('visualization')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                  currentPage === 'visualization' ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-100'
                }`}
              >
                <Map className="w-5 h-5" />
                <span>Track Network</span>
              </button>
              
              <button
                onClick={() => handleNavigate('decisions')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                  currentPage === 'decisions' ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-100'
                }`}
              >
                <Brain className="w-5 h-5" />
                <span>AI Decisions</span>
              </button>
              
              <button
                onClick={() => handleNavigate('simulation')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                  currentPage === 'simulation' ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-100'
                }`}
              >
                <Play className="w-5 h-5" />
                <span>Simulations</span>
              </button>
              
              <button
                onClick={() => handleNavigate('performance')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                  currentPage === 'performance' ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-100'
                }`}
              >
                <BarChart3 className="w-5 h-5" />
                <span>Performance</span>
              </button>
            </div>
            
            <div className="mt-8 pt-8 border-t">
              <div className="px-4 py-3">
                <div className="text-sm font-medium text-gray-900">{currentUser.name}</div>
                <div className="text-xs text-gray-600">{currentUser.section}</div>
                <div className="text-xs text-gray-500 mt-1">{currentUser.role}</div>
              </div>
              
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg hover:bg-gray-100 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* Main Content Area */}
      <div className={currentPage !== 'dashboard' ? 'ml-64' : ''}>
        {renderCurrentPage()}
      </div>
    </div>
  )
}