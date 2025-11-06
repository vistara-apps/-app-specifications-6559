import React, { createContext, useContext, useState, useEffect } from 'react'
import { format, subDays, addDays } from 'date-fns'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

// Mock data
const generateMockItems = () => {
  const categories = ['jacket', 'water_bottle', 'lunch_box', 'electronics', 'other']
  const colors = ['blue', 'red', 'green', 'black', 'pink', 'purple', 'yellow']
  const brands = ['Nike', 'Adidas', 'Hydro Flask', 'Yeti', 'Apple', 'Samsung']
  
  return Array.from({ length: 24 }, (_, i) => {
    const category = categories[Math.floor(Math.random() * categories.length)]
    const color = colors[Math.floor(Math.random() * colors.length)]
    const brand = brands[Math.floor(Math.random() * brands.length)]
    const uploadDate = subDays(new Date(), Math.floor(Math.random() * 30))
    
    return {
      id: `item-${i + 1}`,
      schoolId: 'school-1',
      imageUrl: `https://picsum.photos/400/300?random=${i + 1}`,
      thumbnailUrl: `https://picsum.photos/200/150?random=${i + 1}`,
      category,
      tags: [color, brand.toLowerCase(), category.replace('_', '-')],
      description: `${color} ${brand} ${category.replace('_', ' ')}`,
      status: Math.random() > 0.8 ? 'claimed' : 'available',
      uploadedAt: uploadDate.toISOString(),
      expiresAt: addDays(uploadDate, 90).toISOString(),
      uploadedBy: 'admin-1'
    }
  })
}

export const DataProvider = ({ children }) => {
  const [items, setItems] = useState([])
  const [claims, setClaims] = useState([])
  const [savedSearches, setSavedSearches] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initialize with mock data
    setItems(generateMockItems())
    setLoading(false)
  }, [])

  const addItem = (itemData) => {
    const newItem = {
      id: `item-${Date.now()}`,
      ...itemData,
      uploadedAt: new Date().toISOString(),
      expiresAt: addDays(new Date(), 90).toISOString(),
      status: 'available'
    }
    setItems(prev => [newItem, ...prev])
    return newItem
  }

  const updateItem = (id, updates) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ))
  }

  const addClaim = (claimData) => {
    const newClaim = {
      id: `claim-${Date.now()}`,
      ...claimData,
      submittedAt: new Date().toISOString(),
      status: 'pending'
    }
    setClaims(prev => [newClaim, ...prev])
    return newClaim
  }

  const updateClaim = (id, updates) => {
    setClaims(prev => prev.map(claim => 
      claim.id === id ? { ...claim, ...updates } : claim
    ))
  }

  const addSavedSearch = (searchData) => {
    const newSearch = {
      id: `search-${Date.now()}`,
      ...searchData,
      createdAt: new Date().toISOString()
    }
    setSavedSearches(prev => [newSearch, ...prev])
    return newSearch
  }

  const getItemsByCategory = (category) => {
    return items.filter(item => 
      item.status === 'available' && 
      (category === 'all' || item.category === category)
    )
  }

  const searchItems = (query, category = 'all') => {
    return items.filter(item => {
      if (item.status !== 'available') return false
      if (category !== 'all' && item.category !== category) return false
      
      const searchTerms = query.toLowerCase().split(' ')
      const itemText = `${item.description} ${item.tags.join(' ')}`.toLowerCase()
      
      return searchTerms.every(term => itemText.includes(term))
    })
  }

  const getExpiringItems = () => {
    const now = new Date()
    const thirtyDaysFromNow = addDays(now, 30)
    
    return items.filter(item => {
      const expiresAt = new Date(item.expiresAt)
      return item.status === 'available' && expiresAt <= thirtyDaysFromNow
    })
  }

  const getAnalytics = () => {
    const totalItems = items.length
    const claimedItems = items.filter(item => item.status === 'claimed').length
    const availableItems = items.filter(item => item.status === 'available').length
    const pendingClaims = claims.filter(claim => claim.status === 'pending').length
    
    const categoryStats = items.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1
      return acc
    }, {})

    return {
      totalItems,
      claimedItems,
      availableItems,
      pendingClaims,
      categoryStats,
      claimRate: totalItems > 0 ? Math.round((claimedItems / totalItems) * 100) : 0
    }
  }

  const value = {
    items,
    claims,
    savedSearches,
    loading,
    addItem,
    updateItem,
    addClaim,
    updateClaim,
    addSavedSearch,
    getItemsByCategory,
    searchItems,
    getExpiringItems,
    getAnalytics
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}