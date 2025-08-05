import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function POST(request: NextRequest) {
  try {
    const { address } = await request.json()
    
    if (!address) {
      return NextResponse.json(
        { error: 'Wallet address is required' },
        { status: 400 }
      )
    }

    // Read eligible wallets from JSON file
    const eligiblePath = path.join(process.cwd(), 'data', 'eligible.json')
    const eligibleData = JSON.parse(fs.readFileSync(eligiblePath, 'utf8'))
    
    const isEligible = eligibleData.eligibleWallets.includes(address.toLowerCase())
    
    return NextResponse.json({ eligible: isEligible })
  } catch (error) {
    console.error('Error checking eligibility:', error)
    return NextResponse.json(
      { error: 'Failed to check eligibility' },
      { status: 500 }
    )
  }
} 