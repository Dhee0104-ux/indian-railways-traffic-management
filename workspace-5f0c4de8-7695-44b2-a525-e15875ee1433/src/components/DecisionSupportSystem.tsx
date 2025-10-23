"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Brain, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  RefreshCw,
  Target,
  Zap,
  Shield
} from 'lucide-react'

interface DecisionRecommendation {
  id: string
  type: string
  trainId?: string
  trackId?: string
  action: string
  reason: string
  confidence: number
  expectedImpact: string
  priority: 'HIGH' | 'MEDIUM' | 'LOW'
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED'
}

interface OptimizationMetrics {
  potentialImprovement: number
  riskReduction: number
  estimatedTimeSaved: number
}

interface Scenario {
  id: string
  name: string
  description: string
  constraints: any
  results?: any
  isRunning: boolean
}

export default function DecisionSupportSystem() {
  const [recommendations, setRecommendations] = useState<DecisionRecommendation[]>([])
  const [metrics, setMetrics] = useState<OptimizationMetrics>({
    potentialImprovement: 0,
    riskReduction: 0,
    estimatedTimeSaved: 0
  })
  const [loading, setLoading] = useState(false)
  const [scenarios, setScenarios] = useState<Scenario[]>([])
  const [activeTab, setActiveTab] = useState('recommendations')

  useEffect(() => {
    loadRecommendations()
    loadScenarios()
  }, [])

  const loadRecommendations = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/optimize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          constraints: {
            maxDelay: 30,
            prioritizeType: 'EXPRESS'
          }
        })
      })

      if (response.ok) {
        const data = await response.json()
        const formattedRecommendations = data.recommendations.map((rec: any, index: number) => ({
          id: `rec-${index}`,
          type: rec.type,
          action: rec.action,
          reason: rec.reason,
          confidence: rec.confidence,
          expectedImpact: rec.expectedImpact,
          priority: rec.confidence > 0.8 ? 'HIGH' : rec.confidence > 0.6 ? 'MEDIUM' : 'LOW',
          status: 'PENDING' as const
        }))
        setRecommendations(formattedRecommendations)
        setMetrics(data.metrics)
      }
    } catch (error) {
      console.error('Error loading recommendations:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadScenarios = () => {
    const mockScenarios: Scenario[] = [
      {
        id: '1',
        name: 'Peak Hour Optimization',
        description: 'Optimize train flow during peak hours (6-9 AM, 5-8 PM)',
        constraints: {
          timeWindow: 'peak',
          maxDelay: 15,
          prioritizePassenger: true
        },
        isRunning: false
      },
      {
        id: '2',
        name: 'Maintenance Impact',
        description: 'Assess impact of track maintenance on schedule',
        constraints: {
          includeMaintenance: true,
          rerouteAllowed: true
        },
        isRunning: false
      },
      {
        id: '3',
        name: 'Emergency Response',
        description: 'Emergency rerouting and priority management',
        constraints: {
          emergencyMode: true,
          maxDelay: 5,
          prioritizeExpress: true
        },
        isRunning: false
      }
    ]
    setScenarios(mockScenarios)
  }

  const handleAcceptRecommendation = (id: string) => {
    setRecommendations(prev => 
      prev.map(rec => 
        rec.id === id 
          ? { ...rec, status: 'ACCEPTED' as const }
          : rec
      )
    )
  }

  const handleRejectRecommendation = (id: string) => {
    setRecommendations(prev => 
      prev.map(rec => 
        rec.id === id 
          ? { ...rec, status: 'REJECTED' as const }
          : rec
      )
    )
  }

  const handleAcceptAll = () => {
    setRecommendations(prev => 
      prev.map(rec => 
        rec.status === 'PENDING' 
          ? { ...rec, status: 'ACCEPTED' as const }
          : rec
      )
    )
  }

  const runScenario = async (scenarioId: string) => {
    setScenarios(prev => 
      prev.map(s => 
        s.id === scenarioId 
          ? { ...s, isRunning: true }
          : s
      )
    )

    // Simulate scenario execution
    setTimeout(() => {
      setScenarios(prev => 
        prev.map(s => 
          s.id === scenarioId 
            ? { 
                ...s, 
                isRunning: false,
                results: {
                  improvement: Math.floor(Math.random() * 30) + 10,
                  timeSaved: Math.floor(Math.random() * 60) + 20,
                  riskReduced: Math.floor(Math.random() * 40) + 15
                }
              }
            : s
        )
      )
    }, 3000)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'bg-red-100 text-red-800 border-red-200'
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'LOW': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ACCEPTED': return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'REJECTED': return <AlertTriangle className="w-4 h-4 text-red-600" />
      default: return <Clock className="w-4 h-4 text-blue-600" />
    }
  }

  return (
    <div className="space-y-6">
      {/* AI Optimization Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            AI Decision Support System
          </CardTitle>
          <CardDescription>
            Intelligent optimization powered by machine learning algorithms
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {metrics.potentialImprovement}%
              </div>
              <div className="text-sm text-gray-600">Potential Improvement</div>
              <Progress value={metrics.potentialImprovement} className="mt-2" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {metrics.riskReduction}%
              </div>
              <div className="text-sm text-gray-600">Risk Reduction</div>
              <Progress value={metrics.riskReduction} className="mt-2" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {metrics.estimatedTimeSaved}min
              </div>
              <div className="text-sm text-gray-600">Estimated Time Saved</div>
              <div className="text-xs text-gray-500 mt-1">Across all recommendations</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="recommendations">AI Recommendations</TabsTrigger>
          <TabsTrigger value="scenarios">What-If Analysis</TabsTrigger>
          <TabsTrigger value="optimization">Optimization History</TabsTrigger>
        </TabsList>

        <TabsContent value="recommendations" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Active Recommendations</CardTitle>
                  <CardDescription>
                    AI-powered suggestions for optimal train management
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button 
                    onClick={loadRecommendations} 
                    disabled={loading}
                    variant="outline"
                    size="sm"
                  >
                    <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                    Refresh
                  </Button>
                  <Button onClick={handleAcceptAll} size="sm">
                    Accept All
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recommendations.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Brain className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No active recommendations</p>
                    <p className="text-sm">Click refresh to generate new AI recommendations</p>
                  </div>
                ) : (
                  recommendations.map((rec) => (
                    <div key={rec.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          {getStatusIcon(rec.status)}
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">{rec.action}</h3>
                              <Badge 
                                variant="outline" 
                                className={getPriorityColor(rec.priority)}
                              >
                                {rec.priority}
                              </Badge>
                              <Badge variant="outline">{rec.type}</Badge>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{rec.reason}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">
                            Confidence: {Math.round(rec.confidence * 100)}%
                          </div>
                          <Progress value={rec.confidence * 100} className="w-20 mt-1" />
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                          <Target className="w-4 h-4 inline mr-1" />
                          Expected impact: {rec.expectedImpact}
                        </div>
                        
                        {rec.status === 'PENDING' && (
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              onClick={() => handleAcceptRecommendation(rec.id)}
                            >
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Accept
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleRejectRecommendation(rec.id)}
                            >
                              <AlertTriangle className="w-4 h-4 mr-1" />
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>What-If Scenario Analysis</CardTitle>
              <CardDescription>
                Simulate different scenarios and evaluate their impact
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {scenarios.map((scenario) => (
                  <Card key={scenario.id} className="border-2">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">{scenario.name}</CardTitle>
                      <CardDescription>{scenario.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {scenario.results ? (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Improvement:</span>
                            <span className="font-semibold text-green-600">
                              +{scenario.results.improvement}%
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Time Saved:</span>
                            <span className="font-semibold text-blue-600">
                              {scenario.results.timeSaved}min
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Risk Reduced:</span>
                            <span className="font-semibold text-purple-600">
                              {scenario.results.riskReduced}%
                            </span>
                          </div>
                        </div>
                      ) : (
                        <Button 
                          onClick={() => runScenario(scenario.id)}
                          disabled={scenario.isRunning}
                          className="w-full"
                        >
                          {scenario.isRunning ? (
                            <>
                              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                              Running...
                            </>
                          ) : (
                            <>
                              <Zap className="w-4 h-4 mr-2" />
                              Run Scenario
                            </>
                          )}
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="optimization" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Optimization History</CardTitle>
              <CardDescription>
                Track the impact of AI-powered decisions over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Alert>
                  <Shield className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Optimization Summary:</strong> Over the past 30 days, AI recommendations 
                    have improved punctuality by 12%, reduced delays by 18%, and increased track 
                    utilization by 8%.
                  </AlertDescription>
                </Alert>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h3 className="font-semibold">Recent Optimizations</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 border rounded">
                        <div>
                          <div className="font-medium">Peak Hour Flow Optimization</div>
                          <div className="text-sm text-gray-600">2 hours ago</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">+15%</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 border rounded">
                        <div>
                          <div className="font-medium">Maintenance Rerouting</div>
                          <div className="text-sm text-gray-600">5 hours ago</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">+8%</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 border rounded">
                        <div>
                          <div className="font-medium">Priority Train Allocation</div>
                          <div className="text-sm text-gray-600">1 day ago</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">+22%</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold">Performance Trends</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Punctuality</span>
                          <span className="text-sm font-medium">89.5%</span>
                        </div>
                        <Progress value={89.5} />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">AI Acceptance Rate</span>
                          <span className="text-sm font-medium">94%</span>
                        </div>
                        <Progress value={94} />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">System Efficiency</span>
                          <span className="text-sm font-medium">92%</span>
                        </div>
                        <Progress value={92} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}