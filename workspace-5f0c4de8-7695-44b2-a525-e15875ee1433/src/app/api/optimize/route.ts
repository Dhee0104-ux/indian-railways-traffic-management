import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-static'

interface OptimizationRequest {
  scenario?: string
  constraints?: {
    maxDelay?: number
    prioritizeType?: string
    excludeTracks?: string[]
  }
}

interface OptimizationResult {
  recommendations: Array<{
    type: string
    trainId?: string
    trackId?: string
    action: string
    reason: string
    confidence: number
    expectedImpact: string
  }>
  metrics: {
    potentialImprovement: number
    riskReduction: number
    estimatedTimeSaved: number
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: OptimizationRequest = await request.json()
    const { scenario, constraints } = body

    // Mock optimization result for static deployment
    const mockResult: OptimizationResult = {
      recommendations: [
        {
          type: 'PRIORITY_CHANGE',
          trainId: '2',
          action: 'Allocate priority track access',
          reason: 'High-priority train 12259 is delayed by 25 minutes',
          confidence: 0.9,
          expectedImpact: 'Reduce delay by 15-20 minutes'
        },
        {
          type: 'REROUTE',
          action: 'Reroute trains around maintenance blocks',
          reason: '2 trains affected by maintenance on Agra-Mathura branch',
          confidence: 0.8,
          expectedImpact: 'Prevent additional delays of 10-30 minutes'
        },
        {
          type: 'SCHEDULE_ADJUSTMENT',
          action: 'Adjust departure times to reduce congestion',
          reason: 'Peak hour congestion detected at Delhi Junction',
          confidence: 0.75,
          expectedImpact: 'Improve overall throughput by 15%'
        }
      ],
      metrics: {
        potentialImprovement: 82,
        riskReduction: 65,
        estimatedTimeSaved: 45
      }
    }

    return NextResponse.json(mockResult)
  } catch (error) {
    console.error('Error in optimization:', error)
    return NextResponse.json(
      { error: 'Failed to generate optimization recommendations' },
      { status: 500 }
    )
  }
}