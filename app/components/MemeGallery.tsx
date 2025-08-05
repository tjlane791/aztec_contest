'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, Eye } from 'lucide-react'

interface Meme {
  id: string
  title: string
  description: string
  imageUrl: string
  walletAddress: string
  createdAt: string
  votes: number
}

interface MemeGalleryProps {
  walletAddress: string
  onVoteUpdate: () => void
}

export default function MemeGallery({ walletAddress, onVoteUpdate }: MemeGalleryProps) {
  const [memes, setMemes] = useState<Meme[]>([])
  const [userVotes, setUserVotes] = useState<Record<string, number>>({})
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchMemes()
    if (walletAddress) {
      fetchUserVotes()
    }
  }, [walletAddress])

  const fetchMemes = async () => {
    try {
      const response = await fetch('/api/memes')
      const data = await response.json()
      setMemes(data.memes || [])
    } catch (error) {
      console.error('Error fetching memes:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchUserVotes = async () => {
    try {
      const response = await fetch(`/api/user-votes?wallet=${walletAddress}`)
      const data = await response.json()
      setUserVotes(data.votes || {})
    } catch (error) {
      console.error('Error fetching user votes:', error)
    }
  }

  const handleVote = async (memeId: string) => {
    if (!walletAddress) {
      alert('Please connect your wallet first')
      return
    }

    const currentVotes = userVotes[memeId] || 0
    if (currentVotes >= 2) {
      alert('You have already voted 2 times for this meme')
      return
    }

    try {
      const response = await fetch('/api/vote-meme', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          memeId,
          walletAddress,
        }),
      })

      if (response.ok) {
        // Update local state
        setMemes(prev => prev.map(meme => 
          meme.id === memeId 
            ? { ...meme, votes: meme.votes + 1 }
            : meme
        ))
        setUserVotes(prev => ({
          ...prev,
          [memeId]: (prev[memeId] || 0) + 1
        }))
        onVoteUpdate()
      } else {
        const error = await response.json()
        alert(error.message || 'Failed to vote')
      }
    } catch (error) {
      console.error('Error voting:', error)
      alert('Failed to vote')
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (memes.length === 0) {
    return (
      <div className="text-center py-12">
        <Eye className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No memes yet</h3>
        <p className="text-gray-500">Be the first to create a meme!</p>
      </div>
    )
  }

  // Hitung total votes semua meme
  const totalVotes = memes.reduce((sum, meme) => sum + meme.votes, 0)

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Meme Gallery</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {memes.map((meme) => {
          // Hitung persentase vote
          const percent = totalVotes > 0 ? Math.round((meme.votes / totalVotes) * 100) : 0
          return (
            <div key={meme.id} className="bg-purple-100 rounded-lg shadow-lg overflow-hidden">
              <div className="w-full bg-gray-100 flex items-center justify-center" style={{ minHeight: 320 }}>
                <img
                  src={meme.imageUrl}
                  alt={meme.title}
                  className="max-h-80 w-auto object-contain mx-auto"
                  style={{ maxWidth: '100%', maxHeight: 320 }}
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {meme.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {meme.description}
                </p>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleVote(meme.id)}
                      disabled={!walletAddress || (userVotes[meme.id] || 0) >= 2}
                      className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 disabled:text-gray-400 disabled:cursor-not-allowed"
                    >
                      <MessageCircle size={18} />
                      <span className="text-sm font-semibold">{meme.votes}</span>
                      <span className="text-lg font-bold text-blue-600 ml-1">vote</span>
                    </button>
                    {walletAddress && (
                      <span className="text-xs text-gray-500">
                        {userVotes[meme.id] || 0}/2 votes
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500">
                    {new Date(meme.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="text-xs text-gray-400 font-mono">
                    {meme.walletAddress.slice(0, 6)}...{meme.walletAddress.slice(-4)}
                  </div>
                  <div className="text-xs font-bold text-blue-600">
                    {percent}% win
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
} 