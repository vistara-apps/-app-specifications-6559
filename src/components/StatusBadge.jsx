import React from 'react'
import { Check, Clock, X } from 'lucide-react'

const StatusBadge = ({ status, size = 'sm' }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'available':
        return {
          bg: 'bg-success',
          text: 'text-white',
          icon: null,
          label: 'Available'
        }
      case 'claimed':
        return {
          bg: 'bg-text-muted',
          text: 'text-white',
          icon: Check,
          label: 'Claimed'
        }
      case 'pending':
        return {
          bg: 'bg-warning',
          text: 'text-white',
          icon: Clock,
          label: 'Pending'
        }
      case 'expired':
        return {
          bg: 'bg-danger',
          text: 'text-white',
          icon: X,
          label: 'Expired'
        }
      default:
        return {
          bg: 'bg-text-muted',
          text: 'text-white',
          icon: null,
          label: status
        }
    }
  }

  const config = getStatusConfig()
  const Icon = config.icon
  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-1' : 'text-sm px-3 py-2'

  return (
    <span className={`inline-flex items-center gap-1 font-medium rounded-md ${config.bg} ${config.text} ${sizeClasses}`}>
      {Icon && <Icon className="w-3 h-3" />}
      {config.label}
    </span>
  )
}

export default StatusBadge