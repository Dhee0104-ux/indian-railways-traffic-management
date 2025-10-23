import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-static'

export async function GET() {
  try {
    // Mock data for static deployment
    const mockTracks = [
      {
        id: '1',
        name: 'Delhi-Agra Main Line',
        length: 200,
        capacity: 2,
        status: 'AVAILABLE',
        fromStation: '1',
        toStation: '4',
        from: { id: '1', code: 'NDLS', name: 'New Delhi' },
        to: { id: '4', code: 'AGC', name: 'Agra Cantonment' },
        signals: [],
        schedules: [],
        maintenanceBlocks: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '2',
        name: 'Delhi-Mathura Line',
        length: 150,
        capacity: 1,
        status: 'OCCUPIED',
        fromStation: '3',
        toStation: '5',
        from: { id: '3', code: 'DLI', name: 'Delhi Junction' },
        to: { id: '5', code: 'MTJ', name: 'Mathura Junction' },
        signals: [],
        schedules: [],
        maintenanceBlocks: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ]

    return NextResponse.json(mockTracks)
  } catch (error) {
    console.error('Error fetching tracks:', error)
    return NextResponse.json(
      { error: 'Failed to fetch tracks' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      length,
      capacity,
      fromStationId,
      toStationId
    } = body

    // Mock response for static deployment
    const mockTrack = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      length,
      capacity,
      fromStation: fromStationId,
      toStation: toStationId,
      status: 'AVAILABLE',
      from: { id: fromStationId, code: 'STN1', name: 'Station 1' },
      to: { id: toStationId, code: 'STN2', name: 'Station 2' },
      signals: [],
      schedules: [],
      maintenanceBlocks: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json(mockTrack, { status: 201 })
  } catch (error) {
    console.error('Error creating track:', error)
    return NextResponse.json(
      { error: 'Failed to create track' },
      { status: 500 }
    )
  }
}