import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Tag } from 'lucide-react'
import { format } from 'date-fns'
import StatusBadge from './StatusBadge'

const ItemCard = ({ item, variant = 'default' }) => {
  const isExpiring = () => {
    const daysUntilExpiry = Math.ceil(
      (new Date(item.expiresAt) - new Date()) / (1000 * 60 * 60 * 24)
    )
    return daysUntilExpiry <= 30
  }

  const cardClasses = `
    card overflow-hidden transition-all duration-150 ease-in-out
    ${variant === 'claimed' ? 'opacity-75' : ''}
    ${variant === 'expiring' || isExpiring() ? 'border-l-4 border-l-warning' : ''}
    ${variant === 'expiring' || isExpiring() ? 'bg-warning/5' : ''}
  `

  return (
    <Link to={`/item/${item.id}`} className="block">
      <div className={cardClasses}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={item.thumbnailUrl}
            alt={item.description}
            className={`w-full h-full object-cover transition-transform duration-150 hover:scale-105 ${
              variant === 'claimed' ? 'grayscale' : ''
            }`}
          />
          <div className="absolute top-2 right-2">
            <StatusBadge status={item.status} />
          </div>
          {(variant === 'expiring' || isExpiring()) && (
            <div className="absolute top-2 left-2">
              <span className="bg-warning text-white text-xs font-medium px-2 py-1 rounded-md animate-pulse-slow">
                Expiring Soon
              </span>
            </div>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-text-primary mb-2 line-clamp-2">
            {item.description}
          </h3>
          
          <div className="flex flex-wrap gap-1 mb-3">
            {item.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1 text-xs bg-bg text-text-muted px-2 py-1 rounded-md"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
            {item.tags.length > 3 && (
              <span className="text-xs text-text-muted px-2 py-1">
                +{item.tags.length - 3} more
              </span>
            )}
          </div>
          
          <div className="flex items-center text-xs text-text-muted">
            <Calendar className="w-3 h-3 mr-1" />
            Found {format(new Date(item.uploadedAt), 'MMM d, yyyy')}
          </div>
        </div>
      </div>
    </Link>
  )
}

export default ItemCard