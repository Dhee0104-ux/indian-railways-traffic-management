"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Download, 
  Upload, 
  Settings,
  TrendingUp,
  AlertTriangle,
  Clock,
  Target,
  Zap,
  BarChart3,
  Activity,
  Users,
  Route,
  Calendar,
  Wrench
} from 'lucide-react'

interface ScenarioParameter {
  id: string
  name: string
  type: 'slider' | 'select' | 'toggle' | 'number'
  min?: number
  max?: number
  step?: number
  options?: { value: string; label: string }[]
  value: any
  description: string
}

interface ScenarioResult {
  id: string
  metric: string
  currentValue: number
  simulatedValue: number
  change: number
  changePercent: number
  unit: string
  impact: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL'
}

interface SimulationScenario {
  id: string
  name: string
  description: string
  category: 'PEAK_HOURS' | 'MAINTENANCE' | 'EMERGENCY' | 'WEATHER' | 'CAPACITY'
  parameters: ScenarioParameter[]
  isRunning: boolean
  progress: number
  results?: ScenarioResult[]
  duration: number
  createdAt: string
  lastRun?: string
}

interface SimulationHistory {
  id: string
  scenarioName: string
  timestamp: string
  duration: number
  keyMetrics: {
    punctuality: number
    throughput: number
    delays: number
    utilization: number
  }
  status: 'COMPLETED' | 'FAILED' | 'RUNNING'
}

export default function ScenarioAnalysis() {
  const [scenarios, setScenarios] = useState<SimulationScenario[]>([])
  const [history, setHistory] = useState<SimulationHistory[]>([])
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('scenarios')

  useEffect(() => {
    loadScenarios()
    loadHistory()
  }, [])

  const loadScenarios = () => {
    const mockScenarios: SimulationScenario[] = [
      {
        id: '1',
        name: 'Peak Hour Optimization',
        description: 'Optimize train flow during morning and evening peak hours',
        category: 'PEAK_HOURS',
        parameters: [
          {
            id: 'peakDuration',
            name: 'Peak Duration',
            type: 'slider',
            min: 1,
            max: 4,
            step: 0.5,
            value: 3,
            description: 'Duration of peak hours in hours'
          },
          {
            id: 'trainFrequency',
            name: 'Train Frequency',
            type: 'slider',
            min: 5,
            max: 30,
            step: 1,
            value: 15,
            description: 'Minutes between trains during peak hours'
          },
          {
            id: 'prioritizePassenger',
            name: 'Prioritize Passenger Trains',
            type: 'toggle',
            value: true,
            description: 'Give priority to passenger trains over freight'
          },
          {
            id: 'maxDelay',
            name: 'Maximum Allowed Delay',
            type: 'slider',
            min: 5,
            max: 30,
            step: 1,
            value: 15,
            description: 'Maximum acceptable delay in minutes'
          }
        ],
        isRunning: false,
        progress: 0,
        duration: 300,
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        name: 'Maintenance Impact Analysis',
        description: 'Assess impact of track maintenance on overall network performance',
        category: 'MAINTENANCE',
        parameters: [
          {
            id: 'tracksUnderMaintenance',
            name: 'Tracks Under Maintenance',
            type: 'slider',
            min: 1,
            max: 5,
            step: 1,
            value: 2,
            description: 'Number of tracks simultaneously under maintenance'
          },
          {
            id: 'maintenanceDuration',
            name: 'Maintenance Duration',
            type: 'slider',
            min: 2,
            max: 24,
            step: 1,
            value: 8,
            description: 'Duration of maintenance in hours'
          },
          {
            id: 'rerouteEnabled',
            name: 'Enable Rerouting',
            type: 'toggle',
            value: true,
            description: 'Allow automatic rerouting of trains'
          },
          {
            id: 'speedReduction',
            name: 'Speed Reduction',
            type: 'slider',
            min: 0,
            max: 50,
            step: 5,
            value: 20,
            description: 'Speed reduction percentage in maintenance zones'
          }
        ],
        isRunning: false,
        progress: 0,
        duration: 600,
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        name: 'Emergency Response Protocol',
        description: 'Simulate emergency situations and test response protocols',
        category: 'EMERGENCY',
        parameters: [
          {
            id: 'emergencyType',
            name: 'Emergency Type',
            type: 'select',
            options: [
              { value: 'medical', label: 'Medical Emergency' },
              { value: 'accident', label: 'Track Accident' },
              { value: 'weather', label: 'Severe Weather' },
              { value: 'security', label: 'Security Threat' }
            ],
            value: 'accident',
            description: 'Type of emergency to simulate'
          },
          {
            id: 'responseTime',
            name: 'Response Time',
            type: 'slider',
            min: 5,
            max: 60,
            step: 5,
            value: 15,
            description: 'Emergency response time in minutes'
          },
          {
            id: 'evacuationEnabled',
            name: 'Enable Evacuation',
            type: 'toggle',
            value: false,
            description: 'Simulate passenger evacuation procedures'
          },
          {
            id: 'backupSystems',
            name: 'Backup Systems Active',
            type: 'toggle',
            value: true,
            description: 'Activate backup power and communication systems'
          }
        ],
        isRunning: false,
        progress: 0,
        duration: 180,
        createdAt: new Date().toISOString()
      },
      {
        id: '4',
        name: 'Weather Impact Simulation',
        description: 'Evaluate impact of adverse weather conditions on train operations',
        category: 'WEATHER',
        parameters: [
          {
            id: 'weatherType',
            name: 'Weather Condition',
            type: 'select',
            options: [
              { value: 'rain', label: 'Heavy Rain' },
              { value: 'fog', label: 'Dense Fog' },
              { value: 'wind', label: 'Strong Winds' },
              { value: 'snow', label: 'Heavy Snow' }
            ],
            value: 'rain',
            description: 'Type of weather condition to simulate'
          },
          {
            id: 'visibility',
            name: 'Visibility Range',
            type: 'slider',
            min: 50,
            max: 1000,
            step: 50,
            value: 200,
            description: 'Visibility range in meters'
          },
          {
            id: 'windSpeed',
            name: 'Wind Speed',
            type: 'slider',
            min: 0,
            max: 120,
            step: 5,
            value: 45,
            description: 'Wind speed in km/h'
          },
          {
            id: 'speedLimit',
            name: 'Speed Limit Reduction',
            type: 'slider',
            min: 0,
            max: 75,
            step: 5,
            value: 30,
            description: 'Speed limit reduction percentage'
          }
        ],
        isRunning: false,
        progress: 0,
        duration: 900,
        createdAt: new Date().toISOString()
      }
    ]
    setScenarios(mockScenarios)
  }

  const loadHistory = () => {
    const mockHistory: SimulationHistory[] = [
      {
        id: '1',
        scenarioName: 'Peak Hour Optimization',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        duration: 300,
        keyMetrics: {
          punctuality: 89.5,
          throughput: 94.2,
          delays: 8.3,
          utilization: 82.1
        },
        status: 'COMPLETED'
      },
      {
        id: '2',
        scenarioName: 'Maintenance Impact Analysis',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        duration: 600,
        keyMetrics: {
          punctuality: 78.2,
          throughput: 85.7,
          delays: 15.8,
          utilization: 76.4
        },
        status: 'COMPLETED'
      },
      {
        id: '3',
        scenarioName: 'Weather Impact Simulation',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        duration: 900,
        keyMetrics: {
          punctuality: 72.1,
          throughput: 79.3,
          delays: 22.4,
          utilization: 68.9
        },
        status: 'COMPLETED'
      }
    ]
    setHistory(mockHistory)
  }

  const runScenario = (scenarioId: string) => {
    setScenarios(prev => 
      prev.map(s => 
        s.id === scenarioId 
          ? { ...s, isRunning: true, progress: 0 }
          : s
      )
    )

    // Simulate scenario execution
    const interval = setInterval(() => {
      setScenarios(prev => 
        prev.map(s => {
          if (s.id === scenarioId && s.isRunning) {
            const newProgress = Math.min(100, s.progress + Math.random() * 15)
            if (newProgress >= 100) {
              clearInterval(interval)
              const results = generateScenarioResults(s)
              return { 
                ...s, 
                isRunning: false, 
                progress: 100, 
                results,
                lastRun: new Date().toISOString()
              }
            }
            return { ...s, progress: newProgress }
          }
          return s
        })
      )
    }, 200)
  }

  const generateScenarioResults = (scenario: SimulationScenario): ScenarioResult[] => {
    const baseMetrics = {
      punctuality: 85,
      throughput: 90,
      delays: 10,
      utilization: 80,
      efficiency: 88,
      safety: 95
    }

    const variations = {
      '1': { punctuality: 12, throughput: 8, delays: -15, utilization: 5, efficiency: 10, safety: 2 },
      '2': { punctuality: -8, throughput: -12, delays: 25, utilization: -8, efficiency: -10, safety: 5 },
      '3': { punctuality: -15, throughput: -20, delays: 35, utilization: -15, efficiency: -18, safety: -8 },
      '4': { punctuality: -10, throughput: -15, delays: 28, utilization: -12, efficiency: -14, safety: -5 }
    }

    const variation = variations[scenario.id as keyof typeof variations] || variations['1']

    return Object.entries(baseMetrics).map(([metric, baseValue]) => {
      const change = (baseValue * variation[metric as keyof typeof variation]) / 100
      const simulatedValue = baseValue + change
      const changePercent = (change / baseValue) * 100

      return {
        id: `${scenario.id}-${metric}`,
        metric: metric.charAt(0).toUpperCase() + metric.slice(1),
        currentValue: baseValue,
        simulatedValue: Math.round(simulatedValue * 10) / 10,
        change: Math.round(change * 10) / 10,
        changePercent: Math.round(changePercent * 10) / 10,
        unit: metric === 'delays' ? 'min' : '%',
        impact: changePercent > 0 ? 'POSITIVE' : changePercent < 0 ? 'NEGATIVE' : 'NEUTRAL'
      }
    })
  }

  const updateParameter = (scenarioId: string, parameterId: string, value: any) => {
    setScenarios(prev => 
      prev.map(s => 
        s.id === scenarioId 
          ? {
              ...s,
              parameters: s.parameters.map(p => 
                p.id === parameterId ? { ...p, value } : p
              )
            }
          : s
      )
    )
  }

  const resetScenario = (scenarioId: string) => {
    setScenarios(prev => 
      prev.map(s => 
        s.id === scenarioId 
          ? { 
              ...s, 
              parameters: s.parameters.map(p => ({ 
                ...p, 
                value: p.type === 'toggle' ? false : p.min || 0 
              })),
              progress: 0,
              results: undefined,
              isRunning: false
            }
          : s
      )
    )
  }

  const exportResults = (scenarioId: string) => {
    const scenario = scenarios.find(s => s.id === scenarioId)
    if (!scenario || !scenario.results) return

    const data = {
      scenario: scenario.name,
      parameters: scenario.parameters.reduce((acc, p) => ({ ...acc, [p.name]: p.value }), {}),
      results: scenario.results,
      timestamp: new Date().toISOString()
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `scenario-${scenario.name.replace(/\s+/g, '-')}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'PEAK_HOURS': return <Clock className="w-4 h-4" />
      case 'MAINTENANCE': return <Wrench className="w-4 h-4" />
      case 'EMERGENCY': return <AlertTriangle className="w-4 h-4" />
      case 'WEATHER': return <Activity className="w-4 h-4" />
      case 'CAPACITY': return <Users className="w-4 h-4" />
      default: return <Settings className="w-4 h-4" />
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'POSITIVE': return 'text-green-600'
      case 'NEGATIVE': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case 'POSITIVE': return <TrendingUp className="w-4 h-4" />
      case 'NEGATIVE': return <TrendingUp className="w-4 h-4 rotate-180" />
      default: return <Target className="w-4 h-4" />
    }
  }

  const selectedScenarioData = scenarios.find(s => s.id === selectedScenario)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            What-If Scenario Analysis
          </CardTitle>
          <CardDescription>
            Simulate different scenarios and evaluate their impact on railway operations
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="scenarios">Scenario Library</TabsTrigger>
          <TabsTrigger value="simulation">Simulation Engine</TabsTrigger>
          <TabsTrigger value="history">History & Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="scenarios" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {scenarios.map((scenario) => (
              <Card key={scenario.id} className="border-2 hover:border-blue-300 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {getCategoryIcon(scenario.category)}
                      <div>
                        <CardTitle className="text-lg">{scenario.name}</CardTitle>
                        <CardDescription className="mt-1">
                          {scenario.description}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant="outline">{scenario.category.replace('_', ' ')}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {scenario.isRunning && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Running simulation...</span>
                        <span>{Math.round(scenario.progress)}%</span>
                      </div>
                      <Progress value={scenario.progress} />
                    </div>
                  )}
                  
                  <div className="flex gap-2">
                    <Button 
                      onClick={() => runScenario(scenario.id)}
                      disabled={scenario.isRunning}
                      className="flex-1"
                    >
                      {scenario.isRunning ? (
                        <>
                          <Pause className="w-4 h-4 mr-2" />
                          Running...
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 mr-2" />
                          Run Scenario
                        </>
                      )}
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => setSelectedScenario(scenario.id)}
                    >
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>

                  {scenario.results && (
                    <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm font-medium mb-2">Last Results:</div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {scenario.results.slice(0, 4).map(result => (
                          <div key={result.id} className="flex justify-between">
                            <span>{result.metric}:</span>
                            <span className={getImpactColor(result.impact)}>
                              {result.changePercent > 0 ? '+' : ''}{result.changePercent}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="simulation" className="space-y-4">
          {selectedScenarioData ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Parameters Panel */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      Scenario Parameters
                    </CardTitle>
                    <CardDescription>
                      {selectedScenarioData.name}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {selectedScenarioData.parameters.map((param) => (
                      <div key={param.id} className="space-y-2">
                        <div className="flex justify-between">
                          <label className="text-sm font-medium">{param.name}</label>
                          {param.type === 'slider' && (
                            <span className="text-sm text-gray-600">{param.value}</span>
                          )}
                        </div>
                        
                        {param.type === 'slider' && (
                          <input
                            type="range"
                            min={param.min}
                            max={param.max}
                            step={param.step}
                            value={param.value}
                            onChange={(e) => updateParameter(selectedScenarioData.id, param.id, parseFloat(e.target.value))}
                            className="w-full"
                          />
                        )}
                        
                        {param.type === 'select' && (
                          <select
                            value={param.value}
                            onChange={(e) => updateParameter(selectedScenarioData.id, param.id, e.target.value)}
                            className="w-full p-2 border rounded text-sm"
                          >
                            {param.options?.map(option => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        )}
                        
                        {param.type === 'toggle' && (
                          <Button
                            variant={param.value ? "default" : "outline"}
                            size="sm"
                            onClick={() => updateParameter(selectedScenarioData.id, param.id, !param.value)}
                            className="w-full"
                          >
                            {param.value ? 'Enabled' : 'Disabled'}
                          </Button>
                        )}
                        
                        {param.type === 'number' && (
                          <input
                            type="number"
                            value={param.value}
                            onChange={(e) => updateParameter(selectedScenarioData.id, param.id, parseFloat(e.target.value))}
                            className="w-full p-2 border rounded text-sm"
                          />
                        )}
                        
                        <p className="text-xs text-gray-500">{param.description}</p>
                      </div>
                    ))}
                    
                    <div className="flex gap-2 pt-4">
                      <Button 
                        onClick={() => runScenario(selectedScenarioData.id)}
                        disabled={selectedScenarioData.isRunning}
                        className="flex-1"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Run Simulation
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => resetScenario(selectedScenarioData.id)}
                      >
                        <RotateCcw className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Results Panel */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Simulation Results</CardTitle>
                        <CardDescription>
                          Impact analysis and performance metrics
                        </CardDescription>
                      </div>
                      {selectedScenarioData.results && (
                        <Button 
                          variant="outline"
                          size="sm"
                          onClick={() => exportResults(selectedScenarioData.id)}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Export
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    {selectedScenarioData.results ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {selectedScenarioData.results.map((result) => (
                            <div key={result.id} className="p-4 border rounded-lg">
                              <div className="flex items-center justify-between mb-2">
                                <h3 className="font-medium">{result.metric}</h3>
                                {getImpactIcon(result.impact)}
                              </div>
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span>Current:</span>
                                  <span>{result.currentValue}{result.unit}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span>Simulated:</span>
                                  <span className={getImpactColor(result.impact)}>
                                    {result.simulatedValue}{result.unit}
                                  </span>
                                </div>
                                <div className="flex justify-between text-sm font-medium">
                                  <span>Change:</span>
                                  <span className={getImpactColor(result.impact)}>
                                    {result.change > 0 ? '+' : ''}{result.change}{result.unit} 
                                    ({result.changePercent > 0 ? '+' : ''}{result.changePercent}%)
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        <Alert>
                          <Target className="h-4 w-4" />
                          <AlertDescription>
                            <strong>Summary:</strong> This scenario shows a {selectedScenarioData.name.toLowerCase()} 
                            would {selectedScenarioData.results.filter(r => r.impact === 'POSITIVE').length > selectedScenarioData.results.filter(r => r.impact === 'NEGATIVE').length ? 'improve' : 'reduce'} 
                            overall system performance. Key recommendations should focus on 
                            {selectedScenarioData.results.filter(r => r.impact === 'NEGATIVE').map(r => ` ${r.metric.toLowerCase()}`).join(',')} 
                            optimization.
                          </AlertDescription>
                        </Alert>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>Run the simulation to see results</p>
                        <p className="text-sm">Configure parameters and click "Run Simulation"</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-8">
                <Settings className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-gray-500">Select a scenario to configure and run</p>
                <p className="text-sm text-gray-400">Choose from the scenario library to get started</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Simulation History</CardTitle>
              <CardDescription>
                Previous simulation runs and their results
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {history.map((record) => (
                  <div key={record.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold">{record.scenarioName}</h3>
                        <p className="text-sm text-gray-600">
                          {new Date(record.timestamp).toLocaleString()} • Duration: {record.duration}s
                        </p>
                      </div>
                      <Badge 
                        variant={record.status === 'COMPLETED' ? 'default' : 'destructive'}
                      >
                        {record.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-600">
                          {record.keyMetrics.punctuality}%
                        </div>
                        <div className="text-xs text-gray-600">Punctuality</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-600">
                          {record.keyMetrics.throughput}%
                        </div>
                        <div className="text-xs text-gray-600">Throughput</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-yellow-600">
                          {record.keyMetrics.delays}min
                        </div>
                        <div className="text-xs text-gray-600">Avg Delay</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-purple-600">
                          {record.keyMetrics.utilization}%
                        </div>
                        <div className="text-xs text-gray-600">Utilization</div>
                      </div>
                    </div>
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