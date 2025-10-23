import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-static'

export async function GET() {
  try {
    // Mock data for static deployment
    const mockStations = [
      {
        id: '1',
        code: 'NDLS',
        name: 'New Delhi',
        location: 'New Delhi, India',
        latitude: 28.6139,
        longitude: 77.2090,
        platformCount: 16,
        platforms: Array.from({ length: 16 }, (_, i) => ({
          id: `platform-${i + 1}`,
          number: i + 1,
          status: 'AVAILABLE',
          stationId: '1'
        })),
        fromTracks: [],
        toTracks: [],
        schedules: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '2',
        code: 'NZM',
        name: 'Hazrat Nizamuddin',
        location: 'New Delhi, India',
        latitude: 28.5978,
        longitude: 77.2509,
        platformCount: 7,
        platforms: Array.from({ length: 7 }, (_, i) => ({
          id: `platform-${i + 1}`,
          number: i + 1,
          status: 'AVAILABLE',
          stationId: '2'
        })),
        fromTracks: [],
        toTracks: [],
        schedules: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '3',
        code: 'DLI',
        name: 'Delhi Junction',
        location: 'New Delhi, India',
        latitude: 28.6406,
        longitude: 77.2374,
        platformCount: 10,
        platforms: Array.from({ length: 10 }, (_, i) => ({
          id: `platform-${i + 1}`,
          number: i + 1,
          status: 'AVAILABLE',
          stationId: '3'
        })),
        fromTracks: [],
        toTracks: [],
        schedules: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '4',
        code: 'AGC',
        name: 'Agra Cantonment',
        location: 'Agra, India',
        latitude: 27.1585,
        longitude: 78.0188,
        platformCount: 8,
        platforms: Array.from({ length: 8 }, (_, i) => ({
          id: `platform-${i + 1}`,
          number: i + 1,
          status: 'AVAILABLE',
          stationId: '4'
        })),
        fromTracks: [],
        toTracks: [],
        schedules: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ]

    return NextResponse.json(mockStations)
  } catch (error) {
    console.error('Error fetching stations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch stations' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      code,
      name,
      location,
      latitude,
      longitude,
      platformCount
    } = body

    // Mock response for static deployment
    const mockStation = {
      id: Math.random().toString(36).substr(2, 9),
      code,
      name,
      location,
      latitude,
      longitude,
      platformCount: platformCount || 1,
      platforms: Array.from({ length: platformCount || 1 }, (_, i) => ({
        id: `platform-${i + 1}`,
        number: i + 1,
        status: 'AVAILABLE',
        stationId: Math.random().toString(36).substr(2, 9)
      })),
      fromTracks: [],
      toTracks: [],
      schedules: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json(mockStation, { status: 201 })
  } catch (error) {
    console.error('Error creating station:', error)
    return NextResponse.json(
      { error: 'Failed to create station' },
      { status: 500 }
    )
  }
}