import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const wallet = searchParams.get('wallet')
    
    if (!wallet) {
      return NextResponse.json(
        { error: 'Wallet address is required' },
        { status: 400 }
      )
    }

    // Read meme data
    const memePath = path.join(process.cwd(), 'data', 'meme.json')
    const memeData = JSON.parse(fs.readFileSync(memePath, 'utf8'))
    
    // Get user votes
    const userVotes = memeData.votes[wallet] || {}
    
    return NextResponse.json({ votes: userVotes })
  } catch (error) {
    console.error('Error fetching user votes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch user votes' },
      { status: 500 }
    )
  }
} 