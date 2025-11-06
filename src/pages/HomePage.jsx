import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, TrendingUp, Clock, Search } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'
import SearchBar from '../components/SearchBar'
import ItemCard from '../components/ItemCard'

const HomePage = () => {
  const { user } = useAuth()
  const { items, loading, searchItems, getItemsByCategory, getAnalytics } = useData()
  const [filteredItems, setFilteredItems] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    if (!loading) {
      if (searchQuery) {
        setFilteredItems(searchItems(searchQuery, selectedCategory))
      } else {
        setFilteredItems(getItemsByCategory(selectedCategory))
      }
    }
  }, [items, loading, searchQuery, selectedCategory, searchItems, getItemsByCategory])

  const handleSearch = (query, category) => {
    setSearchQuery(query)
    setSelectedCategory(category)
  }

  const handleFilterChange = (category) => {
    setSelectedCategory(category)
  }

  const analytics = getAnalytics()
  const recentItems = filteredItems.slice(0, 12)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Hero Section */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-4">
          Find Your Lost Items
        </h1>
        <p className="text-text-secondary max-w-2xl mx-auto mb-6">
          Browse photos of lost items found at school. Spot something that belongs to you? 
          Claim it with just a few taps.
        </p>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-surface rounded-lg p-4 border">
            <div className="text-2xl font-bold text-primary">{analytics.availableItems}</div>
            <div className="text-sm text-text-muted">Available Items</div>
          </div>
          <div className="bg-surface rounded-lg p-4 border">
            <div className="text-2xl font-bold text-success">{analytics.claimedItems}</div>
            <div className="text-sm text-text-muted">Items Claimed</div>
          </div>
          <div className="bg-surface rounded-lg p-4 border">
            <div className="text-2xl font-bold text-accent">{analytics.claimRate}%</div>
            <div className="text-sm text-text-muted">Success Rate</div>
          </div>
          <div className="bg-surface rounded-lg p-4 border">
            <div className="text-2xl font-bold text-warning">{analytics.pendingClaims}</div>
            <div className="text-sm text-text-muted">Pending Claims</div>
          </div>
        </div>
      </div>

      {/* Admin Quick Actions */}
      {user?.role === 'admin' && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text-primary mb-2">Admin Actions</h2>
              <p className="text-text-secondary">Manage lost and found items</p>
            </div>
            <div className="flex space-x-3">
              <Link
                to="/admin"
                className="btn-primary flex items-center gap-2"
              >
                <TrendingUp className="w-4 h-4" />
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Search Section */}
      <div className="mb-8">
        <SearchBar
          onSearch={handleSearch}
          onFilterChange={handleFilterChange}
          placeholder="Search by color, brand, or description..."
        />
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">
            {searchQuery ? `Search Results` : 'Recent Items'}
          </h2>
          <p className="text-text-muted">
            {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''} found
          </p>
        </div>
      </div>

      {/* Items Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {recentItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Search className="w-16 h-16 text-text-muted mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No items found</h3>
          <p className="text-text-muted mb-6">
            {searchQuery 
              ? "Try adjusting your search terms or filters"
              : "No lost items have been uploaded yet"
            }
          </p>
          {!searchQuery && (
            <button
              onClick={() => window.location.reload()}
              className="btn-secondary"
            >
              Refresh
            </button>
          )}
        </div>
      )}

      {/* Load More */}
      {filteredItems.length > 12 && (
        <div className="text-center mt-8">
          <button className="btn-secondary">
            Load More Items
          </button>
        </div>
      )}
    </div>
  )
}

export default HomePage