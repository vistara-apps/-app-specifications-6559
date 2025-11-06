import React, { useState } from 'react'
import { Search, Filter, X } from 'lucide-react'

const SearchBar = ({ onSearch, onFilterChange, placeholder = "Search by color, brand, or description..." }) => {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  const categories = [
    { value: 'all', label: 'All Items' },
    { value: 'jacket', label: 'Jackets' },
    { value: 'water_bottle', label: 'Water Bottles' },
    { value: 'lunch_box', label: 'Lunch Boxes' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'other', label: 'Other' },
  ]

  const handleSearch = (searchQuery) => {
    setQuery(searchQuery)
    onSearch?.(searchQuery, selectedCategory)
  }

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    onFilterChange?.(category)
    onSearch?.(query, category)
  }

  const clearSearch = () => {
    setQuery('')
    setSelectedCategory('all')
    onSearch?.('', 'all')
    onFilterChange?.('all')
  }

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-text-muted" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder={placeholder}
          className="input-field pl-10 pr-20 rounded-full"
        />
        <div className="absolute inset-y-0 right-0 flex items-center space-x-2 pr-3">
          {(query || selectedCategory !== 'all') && (
            <button
              onClick={clearSearch}
              className="p-1 text-text-muted hover:text-text-primary transition-colors"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-1 transition-colors ${
              showFilters ? 'text-primary' : 'text-text-muted hover:text-text-primary'
            }`}
            aria-label="Toggle filters"
          >
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Filters */}
      {showFilters && (
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => handleCategoryChange(category.value)}
              className={`px-3 py-2 rounded-full text-sm font-medium transition-all duration-150 ${
                selectedCategory === category.value
                  ? 'bg-primary text-white shadow-button'
                  : 'bg-surface text-text-secondary border border-border hover:border-primary hover:text-primary'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default SearchBar