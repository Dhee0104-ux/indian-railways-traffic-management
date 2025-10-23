import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-static'

export async function GET(request: NextRequest) {
  try {
    // For Netlify deployment, we'll return a response indicating
    // that real-time features are not available in static deployment
    return NextResponse.json({
      message: 'Real-time features are not available in static deployment',
      deployment: 'netlify-static',
      alternatives: [
        'Consider using Netlify Functions for server-side real-time features',
        'Use WebSockets through a third-party service',
        'Implement polling for real-time updates'
      ]
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    // Handle any POST requests to socket.io endpoint
    return NextResponse.json({
      message: 'Socket.IO POST endpoint - not available in static deployment'
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}