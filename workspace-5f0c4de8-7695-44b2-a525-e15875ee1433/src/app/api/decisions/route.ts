import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-static'

export async function GET() {
  try {
    // Mock data for static deployment
    const mockDecisions = [
      {
        id: '1',
        trainId: '1',
        controllerId: '1',
        type: 'PROCEED',
        reason: 'Clear track ahead',
        recommendation: 'Train can proceed at normal speed',
        confidence: 0.95,
        isAccepted: true,
        train: {
          id: '1',
          trainNumber: '12301',
          name: 'Rajdhani Express'
        },
        controller: {
          id: '1',
          name: 'Adithyasree',
          email: 'admin@railways.gov.in'
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '2',
        trainId: '2',
        controllerId: '1',
        type: 'REROUTE',
        reason: 'Track maintenance on primary route',
        recommendation: 'Reroute via alternative path',
        confidence: 0.87,
        isAccepted: false,
        train: {
          id: '2',
          trainNumber: '12259',
          name: 'Duronto Express'
        },
        controller: {
          id: '1',
          name: 'Adithyasree',
          email: 'admin@railways.gov.in'
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ]

    return NextResponse.json(mockDecisions)
  } catch (error) {
    console.error('Error fetching decisions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch decisions' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      trainId,
      controllerId,
      type,
      reason,
      recommendation,
      confidence,
      isAccepted
    } = body

    // Mock response for static deployment
    const mockDecision = {
      id: Math.random().toString(36).substr(2, 9),
      trainId,
      controllerId,
      type,
      reason,
      recommendation,
      confidence,
      isAccepted: isAccepted || false,
      train: {
        id: trainId,
        trainNumber: 'TRAIN001',
        name: 'Sample Train'
      },
      controller: {
        id: controllerId,
        name: 'Controller',
        email: 'controller@railways.gov.in'
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json(mockDecision, { status: 201 })
  } catch (error) {
    console.error('Error creating decision:', error)
    return NextResponse.json(
      { error: 'Failed to create decision' },
      { status: 500 }
    )
  }
}