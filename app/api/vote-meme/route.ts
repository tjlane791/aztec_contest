import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function POST(request: NextRequest) {
  try {
    const { memeId, walletAddress } = await request.json()
    
    if (!memeId || !walletAddress) {
      return NextResponse.json(
        { error: 'Meme ID and wallet address are required' },
        { status: 400 }
      )
    }

    // Read meme data
    const memePath = path.join(process.cwd(), 'data', 'meme.json')
    const memeData = JSON.parse(fs.readFileSync(memePath, 'utf8'))
    
    // Find the meme
    const memeIndex = memeData.memes.findIndex((meme: any) => meme.id === memeId)
    if (memeIndex === -1) {
      return NextResponse.json(
        { error: 'Meme not found' },
        { status: 404 }
      )
    }

    // Check if user has already voted 2 times for this meme
    const userVotes = memeData.votes[walletAddress] || {}
    const currentVotes = userVotes[memeId] || 0
    
    if (currentVotes >= 2) {
      return NextResponse.json(
        { error: 'You have already voted 2 times for this meme' },
        { status: 400 }
      )
    }

    // Update votes
    memeData.memes[memeIndex].votes += 1
    
    if (!memeData.votes[walletAddress]) {
      memeData.votes[walletAddress] = {}
    }
    memeData.votes[walletAddress][memeId] = currentVotes + 1

    // Save updated data
    fs.writeFileSync(memePath, JSON.stringify(memeData, null, 2))

    return NextResponse.json({ 
      success: true, 
      newVoteCount: memeData.memes[memeIndex].votes,
      userVotes: currentVotes + 1
    })
  } catch (error) {
    console.error('Error voting for meme:', error)
    return NextResponse.json(
      { error: 'Failed to vote for meme' },
      { status: 500 }
    )
  }
} 