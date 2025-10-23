"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Target, 
  Activity, 
  AlertTriangle,
  CheckCircle,
  BarChart3,
  PieChart,
  Calendar,
  Download,
  RefreshCw,
  Filter,
  Users,
  Train,
  Route,
  Zap,
  Shield,
  Timer,
  Award
} from 'lucide-react'

interface KPIMetric {
  id: string
  name: string
  value: number
  target: number
  unit: string
  change: number
  changePercent: number
  trend: 'UP' | 'DOWN' | 'STABLE'
  status: 'GOOD' | 'WARNING' | 'CRITICAL'
  category: 'OPERATIONAL' | 'SAFETY' | 'EFFICIENCY' | 'CUSTOMER'
}

interface PerformanceTrend {
  period: string
  punctuality: number
  throughput: number
  delays: number
  utilization: number
  safety: number
  efficiency: number
}

interface DepartmentScore {
  department: string
  score: number
  metrics: {
    punctuality: number
    adherence: number
    efficiency: number
    safety: number
  }
  trend: 'IMPROVING' | 'STABLE' | 'DECLINING'
}

interface AlertThreshold {
  id: string
  metric: string
  threshold: number
  operator: 'GREATER_THAN' | 'LESS_THAN' | 'EQUALS'
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  current: number
  triggered: boolean
  lastTriggered?: string
}

export default function PerformanceDashboard() {
  const [kpiMetrics, setKpiMetrics] = useState<KPIMetric[]>([])
  const [trends, setTrends] = useState<PerformanceTrend[]>([])
  const [departmentScores, setDepartmentScores] = useState<DepartmentScore[]>([])
  const [thresholds, setThresholds] = useState<AlertThreshold[]>([])
  const [selectedPeriod, setSelectedPeriod] = useState('today')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadDashboardData()
  }, [selectedPeriod])

  const loadDashboardData = async () => {
    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      const mockKPIs: KPIMetric[] = [
        {
          id: '1',
          name: 'Punctuality Rate',
          value: 89.5,
          target: 90,
          unit: '%',
          change: 2.3,
          changePercent: 2.6,
          trend: 'UP',
          status: 'GOOD',
          category: 'OPERATIONAL'
        },
        {
          id: '2',
          name: 'Average Delay',
          value: 8.3,
          target: 10,
          unit: 'min',
          change: -1.2,
          changePercent: -12.6,
          trend: 'DOWN',
          status: 'GOOD',
          category: 'CUSTOMER'
        },
        {
          id: '3',
          name: 'Track Utilization',
          value: 78.2,
          target: 85,
          unit: '%',
          change: 3.1,
          changePercent: 4.1,
          trend: 'UP',
          status: 'WARNING',
          category: 'EFFICIENCY'
        },
        {
          id: '4',
          name: 'Safety Incidents',
          value: 2,
          target: 0,
          unit: 'count',
          change: 1,
          changePercent: 100,
          trend: 'UP',
          status: 'CRITICAL',
          category: 'SAFETY'
        },
        {
          id: '5',
          name: 'Throughput',
          value: 94.2,
          target: 95,
          unit: '%',
          change: 1.8,
          changePercent: 1.9,
          trend: 'UP',
          status: 'GOOD',
          category: 'OPERATIONAL'
        },
        {
          id: '6',
          name: 'AI Decision Acceptance',
          value: 87.3,
          target: 85,
          unit: '%',
          change: 5.2,
          changePercent: 6.3,
          trend: 'UP',
          status: 'GOOD',
          category: 'EFFICIENCY'
        },
        {
          id: '7',
          name: 'Customer Satisfaction',
          value: 4.2,
          target: 4.5,
          unit: 'rating',
          change: 0.1,
          changePercent: 2.4,
          trend: 'UP',
          status: 'WARNING',
          category: 'CUSTOMER'
        },
        {
          id: '8',
          name: 'Energy Efficiency',
          value: 82.7,
          target: 80,
          unit: '%',
          change: -2.1,
          changePercent: -2.5,
          trend: 'DOWN',
          status: 'GOOD',
          category: 'EFFICIENCY'
        }
      ]

      const mockTrends: PerformanceTrend[] = [
        { period: 'Jan', punctuality: 85.2, throughput: 91.8, delays: 12.4, utilization: 75.1, safety: 98.5, efficiency: 82.3 },
        { period: 'Feb', punctuality: 86.1, throughput: 92.3, delays: 11.8, utilization: 76.2, safety: 97.8, efficiency: 83.1 },
        { period: 'Mar', punctuality: 87.3, throughput: 93.1, delays: 10.9, utilization: 77.5, safety: 98.2, efficiency: 84.2 },
        { period: 'Apr', punctuality: 88.1, throughput: 93.8, delays: 9.8, utilization: 78.1, safety: 98.8, efficiency: 85.1 },
        { period: 'May', punctuality: 89.5, throughput: 94.2, delays: 8.3, utilization: 78.2, safety: 99.1, efficiency: 86.3 }
      ]

      const mockDepartmentScores: DepartmentScore[] = [
        {
          department: 'Operations Control',
          score: 92.3,
          metrics: { punctuality: 94.1, adherence: 89.7, efficiency: 91.2, safety: 94.2 },
          trend: 'IMPROVING'
        },
        {
          department: 'Maintenance',
          score: 87.8,
          metrics: { punctuality: 85.3, adherence: 92.1, efficiency: 84.7, safety: 89.1 },
          trend: 'STABLE'
        },
        {
          department: 'Customer Service',
          score: 84.2,
          metrics: { punctuality: 82.1, adherence: 86.3, efficiency: 83.9, safety: 84.5 },
          trend: 'IMPROVING'
        },
        {
          department: 'Safety & Security',
          score: 96.7,
          metrics: { punctuality: 98.2, adherence: 95.8, efficiency: 94.3, safety: 98.5 },
          trend: 'STABLE'
        }
      ]

      const mockThresholds: AlertThreshold[] = [
        {
          id: '1',
          metric: 'Average Delay',
          threshold: 15,
          operator: 'GREATER_THAN',
          severity: 'HIGH',
          current: 8.3,
          triggered: false
        },
        {
          id: '2',
          metric: 'Safety Incidents',
          threshold: 1,
          operator: 'GREATER_THAN',
          severity: 'CRITICAL',
          current: 2,
          triggered: true,
          lastTriggered: new Date().toISOString()
        },
        {
          id: '3',
          metric: 'Track Utilization',
          threshold: 90,
          operator: 'GREATER_THAN',
          severity: 'MEDIUM',
          current: 78.2,
          triggered: false
        },
        {
          id: '4',
          metric: 'Punctuality Rate',
          threshold: 85,
          operator: 'LESS_THAN',
          severity: 'HIGH',
          current: 89.5,
          triggered: false
        }
      ]

      setKpiMetrics(mockKPIs)
      setTrends(mockTrends)
      setDepartmentScores(mockDepartmentScores)
      setThresholds(mockThresholds)
      setLoading(false)
    }, 1000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'GOOD': return 'text-green-600 bg-green-100'
      case 'WARNING': return 'text-yellow-600 bg-yellow-100'
      case 'CRITICAL': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'OPERATIONAL': return <Activity className="w-4 h-4" />
      case 'SAFETY': return <Shield className="w-4 h-4" />
      case 'EFFICIENCY': return <Zap className="w-4 h-4" />
      case 'CUSTOMER': return <Users className="w-4 h-4" />
      default: return <Target className="w-4 h-4" />
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'UP': return <TrendingUp className="w-4 h-4 text-green-600" />
      case 'DOWN': return <TrendingDown className="w-4 h-4 text-red-600" />
      default: return <Target className="w-4 h-4 text-gray-600" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'UP': return 'text-green-600'
      case 'DOWN': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getDepartmentTrendColor = (trend: string) => {
    switch (trend) {
      case 'IMPROVING': return 'text-green-600'
      case 'DECLINING': return 'text-red-600'
      default: return 'text-yellow-600'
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

  const exportReport = () => {
    const report = {
      period: selectedPeriod,
      generatedAt: new Date().toISOString(),
      kpiMetrics,
      trends,
      departmentScores,
      thresholds
    }

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `performance-report-${selectedPeriod}-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const overallScore = Math.round(
    kpiMetrics.reduce((acc, metric) => acc + (metric.value / metric.target) * 100, 0) / kpiMetrics.length
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Performance Dashboard
              </CardTitle>
              <CardDescription>
                Key Performance Indicators and System Analytics
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
              </select>
              <Button variant="outline" size="sm" onClick={loadDashboardData} disabled={loading}>
                <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button variant="outline" size="sm" onClick={exportReport}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{overallScore}</div>
              <div className="text-sm text-gray-600">Overall Score</div>
              <Progress value={overallScore} className="mt-2" />
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {kpiMetrics.filter(m => m.status === 'GOOD').length}
              </div>
              <div className="text-sm text-gray-600">Good Metrics</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600">
                {kpiMetrics.filter(m => m.status === 'WARNING').length}
              </div>
              <div className="text-sm text-gray-600">Warnings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">
                {thresholds.filter(t => t.triggered).length}
              </div>
              <div className="text-sm text-gray-600">Active Alerts</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Tabs */}
      <Tabs defaultValue="kpi" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="kpi">KPI Metrics</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="kpi" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {kpiMetrics.map((metric) => (
              <Card key={metric.id} className="border-2 hover:border-blue-200 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getCategoryIcon(metric.category)}
                      <CardTitle className="text-lg">{metric.name}</CardTitle>
                    </div>
                    <Badge className={getStatusColor(metric.status)}>
                      {metric.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="text-2xl font-bold">{metric.value}{metric.unit}</div>
                        <div className="text-sm text-gray-600">Target: {metric.target}{metric.unit}</div>
                      </div>
                      <div className="flex items-center gap-1">
                        {getTrendIcon(metric.trend)}
                        <span className={`text-sm ${getTrendColor(metric.trend)}`}>
                          {metric.change > 0 ? '+' : ''}{metric.change}{metric.unit}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Progress to Target</span>
                        <span>{Math.round((metric.value / metric.target) * 100)}%</span>
                      </div>
                      <Progress 
                        value={Math.min(100, (metric.value / metric.target) * 100)} 
                        className="h-2" 
                      />
                    </div>
                    
                    <div className="text-xs text-gray-500">
                      {metric.changePercent > 0 ? '+' : ''}{metric.changePercent}% from last period
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Trends</CardTitle>
              <CardDescription>
                Historical performance data and trends analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Trend Summary */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600">
                      {trends.length > 0 ? trends[trends.length - 1].punctuality : 0}%
                    </div>
                    <div className="text-sm text-gray-600">Punctuality</div>
                    {trends.length > 1 && (
                      <div className={`text-xs ${getTrendColor(
                        trends[trends.length - 1].punctuality > trends[trends.length - 2].punctuality ? 'UP' : 'DOWN'
                      )}`}>
                        {trends[trends.length - 1].punctuality > trends[trends.length - 2].punctuality ? '↑' : '↓'} 
                        {Math.abs(trends[trends.length - 1].punctuality - trends[trends.length - 2].punctuality).toFixed(1)}%
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">
                      {trends.length > 0 ? trends[trends.length - 1].throughput : 0}%
                    </div>
                    <div className="text-sm text-gray-600">Throughput</div>
                    {trends.length > 1 && (
                      <div className={`text-xs ${getTrendColor(
                        trends[trends.length - 1].throughput > trends[trends.length - 2].throughput ? 'UP' : 'DOWN'
                      )}`}>
                        {trends[trends.length - 1].throughput > trends[trends.length - 2].throughput ? '↑' : '↓'} 
                        {Math.abs(trends[trends.length - 1].throughput - trends[trends.length - 2].throughput).toFixed(1)}%
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-yellow-600">
                      {trends.length > 0 ? trends[trends.length - 1].delays : 0}min
                    </div>
                    <div className="text-sm text-gray-600">Avg Delay</div>
                    {trends.length > 1 && (
                      <div className={`text-xs ${getTrendColor(
                        trends[trends.length - 1].delays < trends[trends.length - 2].delays ? 'UP' : 'DOWN'
                      )}`}>
                        {trends[trends.length - 1].delays < trends[trends.length - 2].delays ? '↓' : '↑'} 
                        {Math.abs(trends[trends.length - 1].delays - trends[trends.length - 2].delays).toFixed(1)}min
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-purple-600">
                      {trends.length > 0 ? trends[trends.length - 1].utilization : 0}%
                    </div>
                    <div className="text-sm text-gray-600">Utilization</div>
                    {trends.length > 1 && (
                      <div className={`text-xs ${getTrendColor(
                        trends[trends.length - 1].utilization > trends[trends.length - 2].utilization ? 'UP' : 'DOWN'
                      )}`}>
                        {trends[trends.length - 1].utilization > trends[trends.length - 2].utilization ? '↑' : '↓'} 
                        {Math.abs(trends[trends.length - 1].utilization - trends[trends.length - 2].utilization).toFixed(1)}%
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-red-600">
                      {trends.length > 0 ? trends[trends.length - 1].safety : 0}%
                    </div>
                    <div className="text-sm text-gray-600">Safety</div>
                    {trends.length > 1 && (
                      <div className={`text-xs ${getTrendColor(
                        trends[trends.length - 1].safety > trends[trends.length - 2].safety ? 'UP' : 'DOWN'
                      )}`}>
                        {trends[trends.length - 1].safety > trends[trends.length - 2].safety ? '↑' : '↓'} 
                        {Math.abs(trends[trends.length - 1].safety - trends[trends.length - 2].safety).toFixed(1)}%
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-orange-600">
                      {trends.length > 0 ? trends[trends.length - 1].efficiency : 0}%
                    </div>
                    <div className="text-sm text-gray-600">Efficiency</div>
                    {trends.length > 1 && (
                      <div className={`text-xs ${getTrendColor(
                        trends[trends.length - 1].efficiency > trends[trends.length - 2].efficiency ? 'UP' : 'DOWN'
                      )}`}>
                        {trends[trends.length - 1].efficiency > trends[trends.length - 2].efficiency ? '↑' : '↓'} 
                        {Math.abs(trends[trends.length - 1].efficiency - trends[trends.length - 2].efficiency).toFixed(1)}%
                      </div>
                    )}
                  </div>
                </div>

                {/* Detailed Trend Chart */}
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-4">Monthly Performance Overview</h3>
                  <div className="space-y-4">
                    {trends.map((trend, index) => (
                      <div key={index} className="grid grid-cols-7 gap-2 text-sm">
                        <div className="font-medium">{trend.period}</div>
                        <div className="text-right">{trend.punctuality}%</div>
                        <div className="text-right">{trend.throughput}%</div>
                        <div className="text-right">{trend.delays}min</div>
                        <div className="text-right">{trend.utilization}%</div>
                        <div className="text-right">{trend.safety}%</div>
                        <div className="text-right">{trend.efficiency}%</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="departments" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {departmentScores.map((dept) => (
              <Card key={dept.department}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{dept.department}</CardTitle>
                    <div className="flex items-center gap-2">
                      <div className="text-2xl font-bold">{dept.score}</div>
                      <div className={`text-sm ${getDepartmentTrendColor(dept.trend)}`}>
                        ({dept.trend})
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Punctuality</span>
                        <span>{dept.metrics.punctuality}%</span>
                      </div>
                      <Progress value={dept.metrics.punctuality} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Schedule Adherence</span>
                        <span>{dept.metrics.adherence}%</span>
                      </div>
                      <Progress value={dept.metrics.adherence} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Efficiency</span>
                        <span>{dept.metrics.efficiency}%</span>
                      </div>
                      <Progress value={dept.metrics.efficiency} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Safety</span>
                        <span>{dept.metrics.safety}%</span>
                      </div>
                      <Progress value={dept.metrics.safety} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Alert Thresholds</CardTitle>
              <CardDescription>
                Configured alert thresholds and current status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {thresholds.map((threshold) => (
                  <div key={threshold.id} className={`p-4 border rounded-lg ${
                    threshold.triggered ? 'border-red-300 bg-red-50' : 'border-gray-200'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{threshold.metric}</h3>
                          <Badge className={getSeverityColor(threshold.severity)}>
                            {threshold.severity}
                          </Badge>
                          {threshold.triggered && (
                            <Badge className="bg-red-100 text-red-800">
                              TRIGGERED
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          Alert when {threshold.metric} is {threshold.operator.toLowerCase()} {threshold.threshold}{threshold.metric === 'Average Delay' ? 'min' : threshold.metric === 'Safety Incidents' ? '' : '%'}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">
                          {threshold.current}{threshold.metric === 'Average Delay' ? 'min' : threshold.metric === 'Safety Incidents' ? '' : '%'}
                        </div>
                        <div className="text-sm text-gray-600">Current Value</div>
                      </div>
                    </div>
                    {threshold.lastTriggered && (
                      <div className="text-xs text-gray-500 mt-2">
                        Last triggered: {new Date(threshold.lastTriggered).toLocaleString()}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}