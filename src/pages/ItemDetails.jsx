import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, Tag, MapPin, User } from 'lucide-react'
import { format } from 'date-fns'
import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'
import StatusBadge from '../components/StatusBadge'
import ClaimModal from '../components/ClaimModal'

const ItemDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { items } = useData()
  const [showClaimModal, setShowClaimModal] = useState(false)

  const item = items.find(item => item.id === id)

  if (!item) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-text-primary mb-4">Item Not Found</h2>
          <p className="text-text-secondary mb-6">
            The item you're looking for doesn't exist or may have been removed.
          </p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Back to Browse
          </button>
        </div>
      </div>
    )
  }

  const handleClaimSuccess = () => {
    // Show success message and redirect
    navigate('/', { 
      state: { 
        message: 'Claim submitted successfully! You will receive an email notification when reviewed.' 
      } 
    })
  }

  const daysUntilExpiry = Math.ceil(
    (new Date(item.expiresAt) - new Date()) / (1000 * 60 * 60 * 24)
  )

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-text-muted hover:text-text-primary transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Browse
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Section */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-lg border">
            <img
              src={item.imageUrl}
              alt={item.description}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              <StatusBadge status={item.status} size="md" />
            </div>
            {daysUntilExpiry <= 30 && item.status === 'available' && (
              <div className="absolute top-4 left-4">
                <span className="bg-warning text-white text-sm font-medium px-3 py-2 rounded-lg animate-pulse-slow">
                  Expires in {daysUntilExpiry} days
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Details Section */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-4">
              {item.description}
            </h1>
            
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {item.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 bg-bg text-text-secondary px-3 py-2 rounded-lg border"
                >
                  <Tag className="w-4 h-4" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Item Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-text-secondary">
              <Calendar className="w-5 h-5" />
              <span>Found on {format(new Date(item.uploadedAt), 'MMMM d, yyyy')}</span>
            </div>
            
            <div className="flex items-center gap-3 text-text-secondary">
              <MapPin className="w-5 h-5" />
              <span>Location: School Lost & Found</span>
            </div>

            <div className="flex items-center gap-3 text-text-secondary">
              <User className="w-5 h-5" />
              <span>Category: {item.category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
            </div>
          </div>

          {/* Expiration Warning */}
          {daysUntilExpiry <= 30 && item.status === 'available' && (
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
              <h3 className="font-medium text-warning mb-2">⚠️ Expiring Soon</h3>
              <p className="text-sm text-text-secondary">
                This item will be donated in {daysUntilExpiry} days if not claimed. 
                Please claim it soon if it belongs to you.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            {item.status === 'available' ? (
              <>
                {user ? (
                  <button
                    onClick={() => setShowClaimModal(true)}
                    className="w-full btn-primary text-lg py-4"
                  >
                    Claim This Item
                  </button>
                ) : (
                  <button
                    onClick={() => navigate('/login', { state: { from: location } })}
                    className="w-full btn-primary text-lg py-4"
                  >
                    Sign In to Claim
                  </button>
                )}
                
                <div className="bg-bg p-4 rounded-lg">
                  <h4 className="font-medium text-text-primary mb-2">How claiming works:</h4>
                  <ul className="text-sm text-text-secondary space-y-1">
                    <li>• Provide your child's name and details about when/where it was lost</li>
                    <li>• School staff will review your claim within 24 hours</li>
                    <li>• You'll receive an email notification when approved</li>
                    <li>• Pick up the item at the main office during school hours</li>
                  </ul>
                </div>
              </>
            ) : (
              <div className="bg-text-muted/10 border border-text-muted/20 rounded-lg p-4 text-center">
                <h3 className="font-medium text-text-primary mb-2">
                  {item.status === 'claimed' ? '✅ Already Claimed' : '❌ No Longer Available'}
                </h3>
                <p className="text-sm text-text-secondary">
                  {item.status === 'claimed' 
                    ? 'This item has been successfully claimed by its owner.'
                    : 'This item is no longer available for claiming.'
                  }
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Claim Modal */}
      <ClaimModal
        item={item}
        isOpen={showClaimModal}
        onClose={() => setShowClaimModal(false)}
        onSuccess={handleClaimSuccess}
      />
    </div>
  )
}

export default ItemDetails