"use client"

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Train, 
  MapPin, 
  AlertTriangle, 
  Settings, 
  ZoomIn, 
  ZoomOut, 
  RefreshCw,
  Activity,
  Clock,
  Route,
  Wrench
} from 'lucide-react'

interface TrackVisualization {
  id: string
  name: string
  fromStation: string
  toStation: string
  length: number
  status: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE' | 'BLOCKED'
  capacity: number
  currentTrains: number
  x1: number
  y1: number
  x2: number
  y2: number
}

interface TrainVisualization {
  id: string
  trainNumber: string
  name: string
  type: string
  status: string
  speed: number
  delay: number
  priority: string
  trackId: string
  position: number // 0 to 1 along the track
  direction: 'FORWARD' | 'BACKWARD'
}

interface StationVisualization {
  id: string
  code: string
  name: string
  x: number
  y: number
  platforms: number
  occupiedPlatforms: number
}

export default function TrackVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [tracks, setTracks] = useState<TrackVisualization[]>([])
  const [trains, setTrains] = useState<TrainVisualization[]>([])
  const [stations, setStations] = useState<StationVisualization[]>([])
  const [selectedItem, setSelectedItem] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  useEffect(() => {
    loadVisualizationData()
    const interval = setInterval(updateTrainPositions, 2000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    drawNetwork()
  }, [tracks, trains, stations, zoom, offset, selectedItem])

  const loadVisualizationData = () => {
    // Mock data for visualization
    const mockStations: StationVisualization[] = [
      { id: '1', code: 'NDLS', name: 'New Delhi', x: 100, y: 200, platforms: 16, occupiedPlatforms: 12 },
      { id: '2', code: 'NZM', name: 'Hazrat Nizamuddin', x: 200, y: 300, platforms: 7, occupiedPlatforms: 5 },
      { id: '3', code: 'DLI', name: 'Delhi Junction', x: 150, y: 100, platforms: 10, occupiedPlatforms: 7 },
      { id: '4', code: 'AGC', name: 'Agra Cantonment', x: 400, y: 150, platforms: 8, occupiedPlatforms: 6 },
      { id: '5', code: 'MTJ', name: 'Mathura Junction', x: 350, y: 250, platforms: 10, occupiedPlatforms: 4 }
    ]

    const mockTracks: TrackVisualization[] = [
      {
        id: '1',
        name: 'Delhi-Agra Main Line',
        fromStation: 'NDLS',
        toStation: 'AGC',
        length: 200,
        status: 'AVAILABLE',
        capacity: 2,
        currentTrains: 1,
        x1: 100,
        y1: 200,
        x2: 400,
        y2: 150
      },
      {
        id: '2',
        name: 'Delhi-Mathura Line',
        fromStation: 'DLI',
        toStation: 'MTJ',
        length: 150,
        status: 'OCCUPIED',
        capacity: 1,
        currentTrains: 1,
        x1: 150,
        y1: 100,
        x2: 350,
        y2: 250
      },
      {
        id: '3',
        name: 'Agra-Mathura Branch',
        fromStation: 'AGC',
        toStation: 'MTJ',
        length: 50,
        status: 'MAINTENANCE',
        capacity: 1,
        currentTrains: 0,
        x1: 400,
        y1: 150,
        x2: 350,
        y2: 250
      },
      {
        id: '4',
        name: 'Delhi Junction Bypass',
        fromStation: 'NDLS',
        toStation: 'DLI',
        length: 30,
        status: 'AVAILABLE',
        capacity: 1,
        currentTrains: 0,
        x1: 100,
        y1: 200,
        x2: 150,
        y2: 100
      }
    ]

    const mockTrains: TrainVisualization[] = [
      {
        id: '1',
        trainNumber: '12301',
        name: 'Rajdhani Express',
        type: 'EXPRESS',
        status: 'RUNNING',
        speed: 85,
        delay: 0,
        priority: 'HIGH',
        trackId: '1',
        position: 0.3,
        direction: 'FORWARD'
      },
      {
        id: '2',
        trainNumber: '12259',
        name: 'Duronto Express',
        type: 'EXPRESS',
        status: 'DELAYED',
        speed: 65,
        delay: 25,
        priority: 'HIGH',
        trackId: '2',
        position: 0.7,
        direction: 'FORWARD'
      },
      {
        id: '3',
        trainNumber: '11077',
        name: 'Jhelum Express',
        type: 'PASSENGER',
        status: 'RUNNING',
        speed: 55,
        delay: 10,
        priority: 'MEDIUM',
        trackId: '1',
        position: 0.8,
        direction: 'FORWARD'
      }
    ]

    setStations(mockStations)
    setTracks(mockTracks)
    setTrains(mockTrains)
  }

  const updateTrainPositions = () => {
    setTrains(prev => prev.map(train => {
      if (train.status === 'RUNNING') {
        const speedFactor = train.speed / 1000 // Convert to position change per update
        let newPosition = train.position + speedFactor
        
        // Wrap around or change direction at track ends
        if (newPosition >= 1) {
          newPosition = 0
        }
        
        return {
          ...train,
          position: newPosition,
          speed: Math.max(0, train.speed + (Math.random() - 0.5) * 10)
        }
      }
      return train
    }))
  }

  const drawNetwork = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    // Apply transformations
    ctx.save()
    ctx.translate(offset.x, offset.y)
    ctx.scale(zoom, zoom)

    // Draw tracks
    tracks.forEach(track => {
      const isSelected = selectedItem === track.id
      
      // Track line
      ctx.beginPath()
      ctx.moveTo(track.x1, track.y1)
      ctx.lineTo(track.x2, track.y2)
      ctx.strokeStyle = getTrackColor(track.status)
      ctx.lineWidth = isSelected ? 6 : 4
      ctx.stroke()

      // Track name
      const midX = (track.x1 + track.x2) / 2
      const midY = (track.y1 + track.y2) / 2
      ctx.fillStyle = '#374151'
      ctx.font = '12px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(track.name, midX, midY - 10)

      // Capacity indicator
      ctx.fillStyle = track.currentTrains >= track.capacity ? '#EF4444' : '#10B981'
      ctx.font = '10px sans-serif'
      ctx.fillText(`${track.currentTrains}/${track.capacity}`, midX, midY + 15)
    })

    // Draw stations
    stations.forEach(station => {
      const isSelected = selectedItem === station.id
      
      // Station circle
      ctx.beginPath()
      ctx.arc(station.x, station.y, isSelected ? 12 : 8, 0, 2 * Math.PI)
      ctx.fillStyle = isSelected ? '#3B82F6' : '#6B7280'
      ctx.fill()
      ctx.strokeStyle = '#FFFFFF'
      ctx.lineWidth = 2
      ctx.stroke()

      // Station code
      ctx.fillStyle = '#374151'
      ctx.font = 'bold 12px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(station.code, station.x, station.y - 20)

      // Platform occupancy
      const occupancyPercent = (station.occupiedPlatforms / station.platforms) * 100
      ctx.fillStyle = occupancyPercent > 80 ? '#EF4444' : occupancyPercent > 60 ? '#F59E0B' : '#10B981'
      ctx.font = '10px sans-serif'
      ctx.fillText(`${station.occupiedPlatforms}/${station.platforms}`, station.x, station.y + 25)
    })

    // Draw trains
    trains.forEach(train => {
      const track = tracks.find(t => t.id === train.trackId)
      if (!track) return

      const x = track.x1 + (track.x2 - track.x1) * train.position
      const y = track.y1 + (track.y2 - track.y1) * train.position

      // Train icon
      ctx.save()
      ctx.translate(x, y)
      
      // Train body
      ctx.fillStyle = getTrainColor(train.status)
      ctx.fillRect(-8, -4, 16, 8)
      
      // Train direction indicator
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(train.direction === 'FORWARD' ? 4 : -12, -2, 4, 4)
      
      ctx.restore()

      // Train number
      ctx.fillStyle = '#374151'
      ctx.font = '10px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(train.trainNumber, x, y - 12)
    })

    ctx.restore()
  }

  const getTrackColor = (status: string) => {
    switch (status) {
      case 'AVAILABLE': return '#10B981'
      case 'OCCUPIED': return '#F59E0B'
      case 'MAINTENANCE': return '#EF4444'
      case 'BLOCKED': return '#6B7280'
      default: return '#6B7280'
    }
  }

  const getTrainColor = (status: string) => {
    switch (status) {
      case 'RUNNING': return '#10B981'
      case 'DELAYED': return '#F59E0B'
      case 'CANCELLED': return '#EF4444'
      case 'SCHEDULED': return '#3B82F6'
      default: return '#6B7280'
    }
  }

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = (event.clientX - rect.left - offset.x) / zoom
    const y = (event.clientY - rect.top - offset.y) / zoom

    // Check if clicked on a station
    const clickedStation = stations.find(station => {
      const distance = Math.sqrt((x - station.x) ** 2 + (y - station.y) ** 2)
      return distance <= 12
    })

    if (clickedStation) {
      setSelectedItem(clickedStation.id)
      return
    }

    // Check if clicked on a track
    const clickedTrack = tracks.find(track => {
      const distance = pointToLineDistance(x, y, track.x1, track.y1, track.x2, track.y2)
      return distance <= 8
    })

    if (clickedTrack) {
      setSelectedItem(clickedTrack.id)
      return
    }

    setSelectedItem(null)
  }

  const pointToLineDistance = (x: number, y: number, x1: number, y1: number, x2: number, y2: number) => {
    const A = x - x1
    const B = y - y1
    const C = x2 - x1
    const D = y2 - y1

    const dot = A * C + B * D
    const lenSq = C * C + D * D
    let param = -1
    if (lenSq !== 0) param = dot / lenSq

    let xx, yy
    if (param < 0) {
      xx = x1
      yy = y1
    } else if (param > 1) {
      xx = x2
      yy = y2
    } else {
      xx = x1 + param * C
      yy = y1 + param * D
    }

    const dx = x - xx
    const dy = y - yy
    return Math.sqrt(dx * dx + dy * dy)
  }

  const handleMouseDown = (event: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true)
    setDragStart({ x: event.clientX - offset.x, y: event.clientY - offset.y })
  }

  const handleMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDragging) {
      setOffset({
        x: event.clientX - dragStart.x,
        y: event.clientY - dragStart.y
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleZoomIn = () => setZoom(prev => Math.min(prev * 1.2, 3))
  const handleZoomOut = () => setZoom(prev => Math.max(prev / 1.2, 0.5))
  const handleReset = () => {
    setZoom(1)
    setOffset({ x: 0, y: 0 })
    setSelectedItem(null)
  }

  const getSelectedItemDetails = () => {
    if (!selectedItem) return null

    const station = stations.find(s => s.id === selectedItem)
    if (station) {
      return {
        type: 'station' as const,
        data: station
      }
    }

    const track = tracks.find(t => t.id === selectedItem)
    if (track) {
      const trackTrains = trains.filter(t => t.trackId === track.id)
      return {
        type: 'track' as const,
        data: track,
        trains: trackTrains
      }
    }

    return null
  }

  const selectedDetails = getSelectedItemDetails()

  const isStationDetails = (details: any): details is { type: 'station'; data: StationVisualization } => {
    return details?.type === 'station'
  }

  const isTrackDetails = (details: any): details is { type: 'track'; data: TrackVisualization; trains: TrainVisualization[] } => {
    return details?.type === 'track'
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Track Network Visualization</CardTitle>
              <CardDescription>
                Real-time railway network with live train positions
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleZoomOut}>
                <ZoomOut className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={handleZoomIn}>
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={handleReset}>
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <canvas
              ref={canvasRef}
              width={800}
              height={500}
              className="border rounded-lg cursor-pointer bg-gray-50"
              onClick={handleCanvasClick}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            />
            
            {/* Legend */}
            <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md border">
              <h4 className="font-semibold text-sm mb-2">Legend</h4>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                  <span>Occupied</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span>Maintenance</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gray-500 rounded"></div>
                  <span>Blocked</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Selected Item Details */}
      {selectedDetails && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {isStationDetails(selectedDetails) ? (
                <MapPin className="w-5 h-5" />
              ) : (
                <Route className="w-5 h-5" />
              )}
              {isStationDetails(selectedDetails) 
                ? selectedDetails.data.name 
                : selectedDetails.data.name
              }
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isStationDetails(selectedDetails) ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <div className="text-sm text-gray-600">Station Code</div>
                  <div className="font-semibold">{selectedDetails.data.code}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Platforms</div>
                  <div className="font-semibold">{selectedDetails.data.platforms}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Occupied</div>
                  <div className="font-semibold">{selectedDetails.data.occupiedPlatforms}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Utilization</div>
                  <div className="font-semibold">
                    {Math.round((selectedDetails.data.occupiedPlatforms / selectedDetails.data.platforms) * 100)}%
                  </div>
                </div>
              </div>
            ) : isTrackDetails(selectedDetails) ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-sm text-gray-600">Length</div>
                    <div className="font-semibold">{selectedDetails.data.length} km</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Capacity</div>
                    <div className="font-semibold">{selectedDetails.data.capacity} trains</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Current Trains</div>
                    <div className="font-semibold">{selectedDetails.data.currentTrains}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Status</div>
                    <Badge variant="outline">{selectedDetails.data.status}</Badge>
                  </div>
                </div>
                
                {selectedDetails.trains && selectedDetails.trains.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-2">Trains on Track</h4>
                    <div className="space-y-2">
                      {selectedDetails.trains.map(train => (
                        <div key={train.id} className="flex items-center justify-between p-2 border rounded">
                          <div>
                            <div className="font-medium">{train.trainNumber} {train.name}</div>
                            <div className="text-sm text-gray-600">
                              {train.speed} km/h • {train.delay > 0 ? `+${train.delay} min delay` : 'On time'}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{train.type}</Badge>
                            <Badge variant="outline">{train.status}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : null}
          </CardContent>
        </Card>
      )}

      {/* Network Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Network Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Tracks</span>
                <span className="font-medium">{tracks.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Available</span>
                <span className="font-medium text-green-600">
                  {tracks.filter(t => t.status === 'AVAILABLE').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Occupied</span>
                <span className="font-medium text-yellow-600">
                  {tracks.filter(t => t.status === 'OCCUPIED').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Maintenance</span>
                <span className="font-medium text-red-600">
                  {tracks.filter(t => t.status === 'MAINTENANCE').length}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Train Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Active Trains</span>
                <span className="font-medium">{trains.filter(t => t.status === 'RUNNING').length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Delayed Trains</span>
                <span className="font-medium text-yellow-600">
                  {trains.filter(t => t.delay > 0).length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Average Speed</span>
                <span className="font-medium">
                  {Math.round(trains.reduce((sum, t) => sum + t.speed, 0) / trains.length)} km/h
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Delay</span>
                <span className="font-medium text-red-600">
                  {trains.reduce((sum, t) => sum + t.delay, 0)} min
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Station Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Stations</span>
                <span className="font-medium">{stations.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Platforms</span>
                <span className="font-medium">
                  {stations.reduce((sum, s) => sum + s.platforms, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Occupied Platforms</span>
                <span className="font-medium">
                  {stations.reduce((sum, s) => sum + s.occupiedPlatforms, 0)}
                </span>
              </div>
              {tracks.filter(t => t.currentTrains >= t.capacity).length > 0 && (
                <div className="flex justify-between">
                  <span className="text-sm text-red-600">Capacity Issues</span>
                  <span className="font-medium text-red-600">
                    {tracks.filter(t => t.currentTrains >= t.capacity).length} tracks at capacity
                  </span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}