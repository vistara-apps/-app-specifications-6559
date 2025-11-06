import React, { useState } from 'react'
import { X, User, MapPin, FileText } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'

const ClaimModal = ({ item, isOpen, onClose, onSuccess }) => {
  const { user } = useAuth()
  const { addClaim } = useData()
  const [formData, setFormData] = useState({
    childName: '',
    claimReason: '',
    contactInfo: user?.email || ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const claim = await addClaim({
        itemId: item.id,
        parentId: user?.id,
        childName: formData.childName,
        claimReason: formData.claimReason,
        contactInfo: formData.contactInfo
      })

      onSuccess?.(claim)
      onClose()
    } catch (error) {
      console.error('Failed to submit claim:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-modal w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-text-primary">Claim This Item</h2>
          <button
            onClick={onClose}
            className="p-2 text-text-muted hover:text-text-primary transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item Preview */}
        <div className="p-6 border-b border-border">
          <div className="flex space-x-4">
            <img
              src={item.thumbnailUrl}
              alt={item.description}
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div>
              <h3 className="font-medium text-text-primary">{item.description}</h3>
              <div className="flex flex-wrap gap-1 mt-2">
                {item.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs bg-bg text-text-muted px-2 py-1 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Claim Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-2">
              <User className="w-4 h-4" />
              Child's Name
            </label>
            <input
              type="text"
              value={formData.childName}
              onChange={(e) => handleChange('childName', e.target.value)}
              placeholder="Enter your child's full name"
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-2">
              <MapPin className="w-4 h-4" />
              Where was it lost?
            </label>
            <input
              type="text"
              value={formData.claimReason}
              onChange={(e) => handleChange('claimReason', e.target.value)}
              placeholder="e.g., Playground, cafeteria, classroom 3B..."
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-primary mb-2">
              <FileText className="w-4 h-4" />
              Additional Details
            </label>
            <textarea
              value={formData.additionalDetails || ''}
              onChange={(e) => handleChange('additionalDetails', e.target.value)}
              placeholder="Any unique identifiers, special markings, or additional information..."
              className="input-field min-h-[80px] resize-none"
              rows={3}
            />
          </div>

          <div className="bg-bg p-4 rounded-lg">
            <h4 className="font-medium text-text-primary mb-2">What happens next?</h4>
            <ul className="text-sm text-text-secondary space-y-1">
              <li>• Your claim will be reviewed by school staff</li>
              <li>• You'll receive an email notification within 24 hours</li>
              <li>• If approved, pick up at the main office during school hours</li>
            </ul>
          </div>

          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting || !formData.childName || !formData.claimReason}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Claim'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ClaimModal