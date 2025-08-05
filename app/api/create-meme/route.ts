import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const walletAddress = formData.get('walletAddress') as string
    const imageFile = formData.get('image') as File

    if (!title || !description || !walletAddress || !imageFile) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Check if wallet is eligible
    const eligiblePath = path.join(process.cwd(), 'data', 'eligible.json')
    const eligibleData = JSON.parse(fs.readFileSync(eligiblePath, 'utf8'))
    
    if (!eligibleData.eligibleWallets.includes(walletAddress.toLowerCase())) {
      return NextResponse.json(
        { error: 'Wallet is not eligible to create memes' },
        { status: 403 }
      )
    }

    // Check if user already created a meme
    const memePath = path.join(process.cwd(), 'data', 'meme.json')
    const memeData = JSON.parse(fs.readFileSync(memePath, 'utf8'))
    
    const existingMeme = memeData.memes.find((meme: any) => 
      meme.walletAddress.toLowerCase() === walletAddress.toLowerCase()
    )
    
    if (existingMeme) {
      return NextResponse.json(
        { error: 'You have already created a meme' },
        { status: 400 }
      )
    }

    // Convert image to base64 for storage
    const bytes = await imageFile.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const base64Image = `data:${imageFile.type};base64,${buffer.toString('base64')}`

    // Create new meme
    const newMeme = {
      id: Date.now().toString(),
      title,
      description,
      imageUrl: base64Image,
      walletAddress,
      createdAt: new Date().toISOString(),
      votes: 0
    }

    // Save to JSON file
    memeData.memes.push(newMeme)
    fs.writeFileSync(memePath, JSON.stringify(memeData, null, 2))

    return NextResponse.json({ success: true, meme: newMeme })
  } catch (error) {
    console.error('Error creating meme:', error)
    return NextResponse.json(
      { error: 'Failed to create meme' },
      { status: 500 }
    )
  }
} 