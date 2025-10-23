import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-static'

export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

interface RouteParams {
  params: Promise<{ id: string }>
}

export async function PUT(
  request: NextRequest,
  context: RouteParams
) {
  try {
    const { id } = await context.params
    const body = await request.json()
    const { status, speed, delay, currentLocation, load } = body

    // Mock response for static deployment
    const mockTrain = {
      id,
      trainNumber: '12301',
      name: 'Rajdhani Express',
      type: 'EXPRESS',
      status: status || 'RUNNING',
      priority: 'HIGH',
      currentLocation: currentLocation || 'Between New Delhi and Agra',
      speed: speed || 85,
      delay: delay || 0,
      capacity: 750,
      load: load || 680,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      schedules: [],
      decisions: []
    }

    return NextResponse.json(mockTrain)
  } catch (error) {
    console.error('Error updating train:', error)
    return NextResponse.json(
      { error: 'Failed to update train' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  context: RouteParams
) {
  try {
    const { id } = await context.params
    
    // Mock response for static deployment
    return NextResponse.json({ 
      message: 'Train deleted successfully (mock)',
      id 
    })
  } catch (error) {
    console.error('Error deleting train:', error)
    return NextResponse.json(
      { error: 'Failed to delete train' },
      { status: 500 }
    )
  }
}