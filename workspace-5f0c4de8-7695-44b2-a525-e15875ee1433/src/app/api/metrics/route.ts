import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-static'

export async function GET(request: NextRequest) {
  try {
    // For static deployment, we'll ignore the search params and return default data
    const period = 'today' // Default to today for static export

    // Mock data for static deployment
    const mockMetrics = {
      summary: {
        totalTrains: 45,
        onTimeTrains: 38,
        delayedTrains: 5,
        cancelledTrains: 2,
        runningTrains: 12,
        averageDelay: 8.5,
        punctuality: 84.4,
        utilization: 67.8,
        throughput: 3.2,
        aiAcceptanceRate: 92.3
      },
      trends: {
        delayTrend: -12.5,
        punctualityTrend: 5.8,
        throughputTrend: 8.2
      },
      performanceMetrics: [
        {
          id: '1',
          date: new Date().toISOString(),
          totalTrains: 45,
          onTimeTrains: 38,
          delayedTrains: 5,
          cancelledTrains: 2,
          averageDelay: 8.5,
          throughput: 3.2,
          utilization: 67.8,
          createdAt: new Date().toISOString()
        }
      ],
      period
    }

    return NextResponse.json(mockMetrics)
  } catch (error) {
    console.error('Error fetching metrics:', error)
    return NextResponse.json(
      { error: 'Failed to fetch metrics' },
      { status: 500 }
    )
  }
}