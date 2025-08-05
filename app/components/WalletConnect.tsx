'use client'

import { useState, useEffect } from 'react'
import { ethers } from 'ethers'
import { Wallet, X } from 'lucide-react'

interface WalletConnectProps {
  onWalletConnected: (address: string, isEligible: boolean) => void
}

export default function WalletConnect({ onWalletConnected }: WalletConnectProps) {
  const [walletAddress, setWalletAddress] = useState<string>('')
  const [isConnected, setIsConnected] = useState(false)
  const [isEligible, setIsEligible] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        setIsLoading(true)
        const provider = new ethers.BrowserProvider(window.ethereum)
        const accounts = await provider.send("eth_requestAccounts", [])
        const address = accounts[0]
        
        setWalletAddress(address)
        setIsConnected(true)
        
        // Check if wallet is eligible
        const response = await fetch('/api/check-eligibility', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ address }),
        })
        
        const { eligible } = await response.json()
        setIsEligible(eligible)
        onWalletConnected(address, eligible)
        
      } catch (error) {
        console.error('Error connecting wallet:', error)
        alert('Failed to connect wallet')
      } finally {
        setIsLoading(false)
      }
    } else {
      alert('Please install MetaMask!')
    }
  }

  const disconnectWallet = () => {
    setWalletAddress('')
    setIsConnected(false)
    setIsEligible(false)
    onWalletConnected('', false)
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Connect Wallet</h2>
      
      {!isConnected ? (
        <button
          onClick={connectWallet}
          disabled={isLoading}
          className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
        >
          <Wallet size={20} />
          {isLoading ? 'Connecting...' : 'Connect MetaMask'}
        </button>
      ) : (
        <div className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Connected</p>
                <p className="text-xs text-green-500 font-mono break-all">
                  {walletAddress}
                </p>
              </div>
              <button
                onClick={disconnectWallet}
                className="text-green-600 hover:text-green-800"
              >
                <X size={16} />
              </button>
            </div>
          </div>
          
          {isEligible ? (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-600 font-medium">
                ✅ Wallet is eligible for meme tournament!
              </p>
            </div>
          ) : (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-sm text-red-600 font-medium">
                ❌ Wallet is not eligible for meme tournament
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
} 