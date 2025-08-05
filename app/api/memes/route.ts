import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function GET() {
  try {
    const memePath = path.join(process.cwd(), 'data', 'meme.json')
    const memeData = JSON.parse(fs.readFileSync(memePath, 'utf8'))
    
    return NextResponse.json({ memes: memeData.memes || [] })
  } catch (error) {
    console.error('Error fetching memes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch memes' },
      { status: 500 }
    )
  }
} 