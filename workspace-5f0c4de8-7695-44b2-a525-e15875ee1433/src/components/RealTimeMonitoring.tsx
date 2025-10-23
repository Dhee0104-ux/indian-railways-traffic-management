"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Activity, 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Train, 
  TrendingUp,
  Users,
  Zap,
  Shield,
  Wifi,
  WifiOff,
  Pause,
  Play,
  SkipForward,
  SkipBack,
  Wrench
} from 'lucide-react'
import { io, Socket } from 'socket.io-client'

interface RealTimeTrain {
  id: string
  trainNumber: string
  name: string
  type: 'EXPRESS' | 'PASSENGER' | 'FREIGHT' | 'SUBURBAN' | 'SPECIAL'
  status: 'SCHEDULED' | 'RUNNING' | 'DELAYED' | 'CANCELLED' | 'COMPLETED'
  currentLocation: string
  nextStation: string
  speed: number
  maxSpeed: number
  delay: number
  priority: 'HIGH' | 'MEDIUM' | 'LOW'
  capacity: number
  load: number
  eta: string
  lastUpdate: string
}

interface SystemAlert {
  id: string
  type: 'DELAY' | 'MAINTENANCE' | 'EMERGENCY' | 'SCHEDULE_CHANGE' | 'WEATHER'
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  title: string
  description: string
  trainId?: string
  trackId?: string
  timestamp: string
  acknowledged: boolean
}

interface NetworkStatus {
  connected: boolean
  latency: number
  lastUpdate: string
  activeControllers: number
  activeTrains: number
  systemLoad: number
}

export default function RealTimeMonitoring() {
  const [trains, setTrains] = useState<RealTimeTrain[]>([])
  const [alerts, setAlerts] = useState<SystemAlert[]>([])
  const [networkStatus, setNetworkStatus] = useState<NetworkStatus>({
    connected: false,
    latency: 0,
    lastUpdate: '',
    activeControllers: 0,
    activeTrains: 0,
    systemLoad: 0
  })
  const [selectedTrain, setSelectedTrain] = useState<string | null>(null)
  const [socket, setSocket] = useState<Socket | null>(null)
  const [autoRefresh, setAutoRefresh] = useState(true)

  useEffect(() => {
    // Initialize Socket.io connection
    const socketInstance = io('http://localhost:3000', {
      transports: ['websocket', 'polling']
    })

    socketInstance.on('connect', () => {
      setNetworkStatus(prev => ({
        ...prev,
        connected: true,
        lastUpdate: new Date().toISOString()
      }))
    })

    socketInstance.on('disconnect', () => {
      setNetworkStatus(prev => ({
        ...prev,
        connected: false
      }))
    })

    socketInstance.on('trainUpdate', (trainData: RealTimeTrain) => {
      setTrains(prev => {
        const existingIndex = prev.findIndex(t => t.id === trainData.id)
        if (existingIndex >= 0) {
          const updated = [...prev]
          updated[existingIndex] = trainData
          return updated
        }
        return [...prev, trainData]
      })
    })

    socketInstance.on('alert', (alertData: SystemAlert) => {
      setAlerts(prev => [alertData, ...prev])
    })

    socketInstance.on('networkStatus', (status: NetworkStatus) => {
      setNetworkStatus(status)
    })

    setSocket(socketInstance)

    // Load initial data
    loadInitialData()

    // Set up periodic refresh if auto-refresh is enabled
    let refreshInterval: NodeJS.Timeout
    if (autoRefresh) {
      refreshInterval = setInterval(loadInitialData, 10000) // Refresh every 10 seconds
    }

    return () => {
      socketInstance.disconnect()
      if (refreshInterval) clearInterval(refreshInterval)
    }
  }, [autoRefresh])

  const loadInitialData = () => {
    // Mock initial data
    const mockTrains: RealTimeTrain[] = [
      {
        id: '1',
        trainNumber: '12301',
        name: 'Rajdhani Express',
        type: 'EXPRESS',
        status: 'RUNNING',
        currentLocation: 'Between New Delhi and Agra',
        nextStation: 'Agra Cantonment',
        speed: 85,
        maxSpeed: 130,
        delay: 0,
        priority: 'HIGH',
        capacity: 750,
        load: 680,
        eta: '14:30',
        lastUpdate: new Date().toISOString()
      },
      {
        id: '2',
        trainNumber: '12259',
        name: 'Duronto Express',
        type: 'EXPRESS',
        status: 'DELAYED',
        currentLocation: 'Near Mathura Junction',
        nextStation: 'Agra Cantonment',
        speed: 65,
        maxSpeed: 110,
        delay: 25,
        priority: 'HIGH',
        capacity: 820,
        load: 750,
        eta: '15:45',
        lastUpdate: new Date().toISOString()
      },
      {
        id: '3',
        trainNumber: '11077',
        name: 'Jhelum Express',
        type: 'PASSENGER',
        status: 'RUNNING',
        currentLocation: 'Approaching Delhi Junction',
        nextStation: 'New Delhi',
        speed: 55,
        maxSpeed: 90,
        delay: 10,
        priority: 'MEDIUM',
        capacity: 500,
        load: 420,
        eta: '13:15',
        lastUpdate: new Date().toISOString()
      },
      {
        id: '4',
        trainNumber: '58201',
        name: 'Passenger',
        type: 'PASSENGER',
        status: 'SCHEDULED',
        currentLocation: 'Delhi Junction',
        nextStation: 'Hazrat Nizamuddin',
        speed: 0,
        maxSpeed: 80,
        delay: 0,
        priority: 'LOW',
        capacity: 300,
        load: 0,
        eta: '14:00',
        lastUpdate: new Date().toISOString()
      }
    ]

    const mockAlerts: SystemAlert[] = [
      {
        id: '1',
        type: 'DELAY',
        severity: 'HIGH',
        title: 'Train 12259 Delayed',
        description: 'Duronto Express running 25 minutes behind schedule due to signal issues',
        trainId: '2',
        timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
        acknowledged: false
      },
      {
        id: '2',
        type: 'MAINTENANCE',
        severity: 'MEDIUM',
        title: 'Track Maintenance',
        description: 'Agra-Mathura branch line under maintenance until 18:00',
        trackId: '3',
        timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
        acknowledged: true
      },
      {
        id: '3',
        type: 'WEATHER',
        severity: 'LOW',
        title: 'Weather Alert',
        description: 'Light rain expected in Delhi-Agra sector, minor delays possible',
        timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
        acknowledged: false
      }
    ]

    setTrains(mockTrains)
    setAlerts(mockAlerts)
    setNetworkStatus(prev => ({
      ...prev,
      activeTrains: mockTrains.filter(t => t.status === 'RUNNING').length,
      systemLoad: Math.random() * 100
    }))
  }

  const acknowledgeAlert = (alertId: string) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === alertId 
          ? { ...alert, acknowledged: true }
          : alert
      )
    )
  }

  const getTrainStatusColor = (status: string) => {
    switch (status) {
      case 'RUNNING': return 'bg-green-500'
      case 'DELAYED': return 'bg-yellow-500'
      case 'CANCELLED': return 'bg-red-500'
      case 'SCHEDULED': return 'bg-blue-500'
      case 'COMPLETED': return 'bg-gray-500'
      default: return 'bg-gray-500'
    }
  }

  const getAlertSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return 'bg-red-100 text-red-800 border-red-200'
      case 'HIGH': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'LOW': return 'bg-blue-100 text-blue-800 border-blue-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'DELAY': return <Clock className="w-4 h-4" />
      case 'MAINTENANCE': return <Wrench className="w-4 h-4" />
      case 'EMERGENCY': return <AlertTriangle className="w-4 h-4" />
      case 'WEATHER': return <Shield className="w-4 h-4" />
      default: return <AlertTriangle className="w-4 h-4" />
    }
  }

  const selectedTrainData = trains.find(t => t.id === selectedTrain)

  return (
    <div className="space-y-6">
      {/* Network Status Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Real-Time Monitoring
              </CardTitle>
              <CardDescription>
                Live train tracking and system status updates
              </CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {networkStatus.connected ? (
                  <Wifi className="w-4 h-4 text-green-500" />
                ) : (
                  <WifiOff className="w-4 h-4 text-red-500" />
                )}
                <span className="text-sm">
                  {networkStatus.connected ? 'Connected' : 'Disconnected'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAutoRefresh(!autoRefresh)}
                >
                  {autoRefresh ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {autoRefresh ? 'Pause' : 'Resume'}
                </Button>
                <Button variant="outline" size="sm" onClick={loadInitialData}>
                  <SkipForward className="w-4 h-4" />
                  Refresh
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {networkStatus.activeTrains}
              </div>
              <div className="text-sm text-gray-600">Active Trains</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {trains.filter(t => t.delay > 0).length}
              </div>
              <div className="text-sm text-gray-600">Delayed Trains</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {alerts.filter(a => !a.acknowledged).length}
              </div>
              <div className="text-sm text-gray-600">Active Alerts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {networkStatus.activeControllers}
              </div>
              <div className="text-sm text-gray-600">Controllers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600">
                {Math.round(networkStatus.systemLoad)}%
              </div>
              <div className="text-sm text-gray-600">System Load</div>
              <Progress value={networkStatus.systemLoad} className="mt-1" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Train List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Live Train Status</CardTitle>
              <CardDescription>
                Real-time position and status of all trains
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {trains.map((train) => (
                  <div
                    key={train.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedTrain === train.id ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedTrain(train.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${getTrainStatusColor(train.status)}`} />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{train.trainNumber}</span>
                            <span className="text-sm text-gray-600">{train.name}</span>
                            <Badge variant="outline">{train.type}</Badge>
                            <Badge 
                              variant="outline" 
                              className={
                                train.priority === 'HIGH' ? 'bg-red-100 text-red-800' :
                                train.priority === 'MEDIUM' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-green-100 text-green-800'
                              }
                            >
                              {train.priority}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {train.currentLocation}
                            </span>
                            <span className="flex items-center gap-1">
                              <Activity className="w-3 h-3" />
                              {train.speed} km/h
                            </span>
                            {train.delay > 0 && (
                              <span className="flex items-center gap-1 text-yellow-600">
                                <Clock className="w-3 h-3" />
                                +{train.delay} min
                              </span>
                            )}
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {train.load}/{train.capacity}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">ETA: {train.eta}</div>
                        <div className="text-xs text-gray-500">
                          Next: {train.nextStation}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Alerts</CardTitle>
              <CardDescription>
                System alerts and notifications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {alerts.filter(a => !a.acknowledged).length === 0 ? (
                  <div className="text-center py-4 text-gray-500">
                    <Shield className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No active alerts</p>
                  </div>
                ) : (
                  alerts
                    .filter(a => !a.acknowledged)
                    .map((alert) => (
                      <Alert key={alert.id} className="border-l-4 border-l-orange-500">
                        {getAlertIcon(alert.type)}
                        <AlertDescription>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium">{alert.title}</span>
                                <Badge 
                                  variant="outline" 
                                  className={getAlertSeverityColor(alert.severity)}
                                >
                                  {alert.severity}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600">{alert.description}</p>
                              <p className="text-xs text-gray-500 mt-1">
                                {new Date(alert.timestamp).toLocaleTimeString()}
                              </p>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => acknowledgeAlert(alert.id)}
                            >
                              Acknowledge
                            </Button>
                          </div>
                        </AlertDescription>
                      </Alert>
                    ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Selected Train Details */}
          {selectedTrainData && (
            <Card>
              <CardHeader>
                <CardTitle>Train Details</CardTitle>
                <CardDescription>
                  {selectedTrainData.trainNumber} {selectedTrainData.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-sm text-gray-600">Status</div>
                      <Badge variant="outline">{selectedTrainData.status}</Badge>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Priority</div>
                      <Badge 
                        variant="outline"
                        className={
                          selectedTrainData.priority === 'HIGH' ? 'bg-red-100 text-red-800' :
                          selectedTrainData.priority === 'MEDIUM' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }
                      >
                        {selectedTrainData.priority}
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm text-gray-600">Speed</div>
                    <div className="flex items-center gap-2">
                      <Progress 
                        value={(selectedTrainData.speed / selectedTrainData.maxSpeed) * 100} 
                        className="flex-1" 
                      />
                      <span className="text-sm font-medium">
                        {selectedTrainData.speed} / {selectedTrainData.maxSpeed} km/h
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm text-gray-600">Load</div>
                    <div className="flex items-center gap-2">
                      <Progress 
                        value={(selectedTrainData.load / selectedTrainData.capacity) * 100} 
                        className="flex-1" 
                      />
                      <span className="text-sm font-medium">
                        {selectedTrainData.load} / {selectedTrainData.capacity}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-sm text-gray-600">Current Location</div>
                      <div className="text-sm font-medium">{selectedTrainData.currentLocation}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Next Station</div>
                      <div className="text-sm font-medium">{selectedTrainData.nextStation}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-sm text-gray-600">Delay</div>
                      <div className={`text-sm font-medium ${selectedTrainData.delay > 0 ? 'text-yellow-600' : 'text-green-600'}`}>
                        {selectedTrainData.delay > 0 ? `+${selectedTrainData.delay} min` : 'On time'}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">ETA</div>
                      <div className="text-sm font-medium">{selectedTrainData.eta}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}