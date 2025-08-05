'use client'

import { useState } from 'react'
import WalletConnect from './components/WalletConnect'
import CreateMeme from './components/CreateMeme'
import MemeGallery from './components/MemeGallery'
import { Trophy, Users, TrendingUp } from 'lucide-react'

export default function Home() {
  const [walletAddress, setWalletAddress] = useState('')
  const [isEligible, setIsEligible] = useState(false)
  const [activeTab, setActiveTab] = useState<'gallery' | 'create'>('gallery')

  const handleWalletConnected = (address: string, eligible: boolean) => {
    setWalletAddress(address)
    setIsEligible(eligible)
  }

  const handleMemeCreated = () => {
    setActiveTab('gallery')
  }

  const handleVoteUpdate = () => {
    // Refresh gallery data
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <Trophy className="h-8 w-8 text-primary-600" />
              <h1 className="text-2xl font-bold text-gray-900">Meme Tournament</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Users size={16} />
                <span>Connect & Vote</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Wallet Connection */}
        <div className="mb-8">
          <WalletConnect onWalletConnected={handleWalletConnected} />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Trophy className="h-8 w-8 text-yellow-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Tournament Status</p>
                <p className="text-2xl font-semibold text-gray-900">Active</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-8 w-8 text-blue-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Eligible Wallets</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {isEligible ? 'Connected' : 'Not Connected'}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Your Status</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {walletAddress ? 'Ready' : 'Connect Wallet'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('gallery')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'gallery'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Meme Gallery
              </button>
              
              {isEligible && (
                <button
                  onClick={() => setActiveTab('create')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'create'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Create Meme
                </button>
              )}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {activeTab === 'gallery' && (
            <MemeGallery 
              walletAddress={walletAddress} 
              onVoteUpdate={handleVoteUpdate} 
            />
          )}
          
          {activeTab === 'create' && isEligible && (
            <CreateMeme 
              walletAddress={walletAddress} 
              onMemeCreated={handleMemeCreated} 
            />
          )}
          
          {activeTab === 'create' && !isEligible && (
            <div className="text-center py-12">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <h3 className="text-lg font-medium text-yellow-800 mb-2">
                  Wallet Not Eligible
                </h3>
                <p className="text-yellow-700">
                  Your wallet is not eligible to create memes. Please connect an eligible wallet.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
} 