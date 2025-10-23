import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-static'

export async function GET() {
  try {
    // Mock data for static deployment
    const mockTrains = [
      {
        id: '1',
        trainNumber: '12301',
        name: 'Rajdhani Express',
        type: 'EXPRESS',
        priority: 'HIGH',
        status: 'RUNNING',
        currentLocation: 'Between New Delhi and Agra',
        speed: 85,
        delay: 0,
        capacity: 750,
        load: 680,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        schedules: [],
        decisions: []
      },
      {
        id: '2',
        trainNumber: '12259',
        name: 'Duronto Express',
        type: 'EXPRESS',
        priority: 'HIGH',
        status: 'DELAYED',
        currentLocation: 'Near Mathura Junction',
        speed: 65,
        delay: 25,
        capacity: 820,
        load: 750,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        schedules: [],
        decisions: []
      },
      {
        id: '3',
        trainNumber: '11077',
        name: 'Jhelum Express',
        type: 'PASSENGER',
        priority: 'MEDIUM',
        status: 'RUNNING',
        currentLocation: 'Approaching Delhi Junction',
        speed: 55,
        delay: 10,
        capacity: 500,
        load: 420,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        schedules: [],
        decisions: []
      }
    ]

    return NextResponse.json(mockTrains)
  } catch (error) {
    console.error('Error fetching trains:', error)
    return NextResponse.json(
      { error: 'Failed to fetch trains' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      trainNumber,
      name,
      type,
      priority,
      capacity,
      currentLocation
    } = body

    // Mock response for static deployment
    const mockTrain = {
      id: Math.random().toString(36).substr(2, 9),
      trainNumber,
      name,
      type,
      priority,
      capacity,
      currentLocation,
      status: 'SCHEDULED',
      speed: 0,
      delay: 0,
      load: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      schedules: [],
      decisions: []
    }

    return NextResponse.json(mockTrain, { status: 201 })
  } catch (error) {
    console.error('Error creating train:', error)
    return NextResponse.json(
      { error: 'Failed to create train' },
      { status: 500 }
    )
  }
}