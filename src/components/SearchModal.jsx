import { Search, X, Star } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const SearchModal = ({ isOpen, onClose, onSearch, onCategoryChange, products = [], categories = [] }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState([]);
  const inputRef = useRef(null);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Save recent searches to localStorage
  const saveRecentSearch = (query) => {
    if (!query.trim()) return;
    
    const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  // Remove a recent search
  const removeRecentSearch = (query, e) => {
    e.stopPropagation();
    const updated = recentSearches.filter(s => s !== query);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  // Clear all recent searches
  const clearAllRecentSearches = (e) => {
    e.stopPropagation();
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  // Handle search
  const handleSearch = (query) => {
    if (query.trim()) {
      saveRecentSearch(query);
      onSearch(query);
      onClose();
    }
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch(searchQuery);
  };

  // Handle recent search click
  const handleRecentSearchClick = (query) => {
    setSearchQuery(query);
    handleSearch(query);
  };

  // Get trending products (top rated products)
  const trendingProducts = products
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);

  // Get trending collections (categories)
  const trendingCollections = categories.slice(0, 5);

  // Filter products based on search query
  const filteredProducts = searchQuery.trim()
    ? products.filter(product => 
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category?.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 pb-10 px-4 bg-black bg-opacity-50 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[85vh] overflow-y-auto animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Search Input */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
          <div className="flex items-center gap-4">
            <form onSubmit={handleSubmit} className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search a products"
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </form>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Recent Searches</h3>
                <button
                  onClick={clearAllRecentSearches}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Clear all
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleRecentSearchClick(search)}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-700 transition-colors"
                  >
                    <span>{search}</span>
                    <button
                      onClick={(e) => removeRecentSearch(search, e)}
                      className="hover:bg-gray-300 rounded-full p-0.5 transition-colors"
                    >
                      <X className="w-3 h-3 text-gray-500" />
                    </button>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search Results */}
          {filteredProducts.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Search Results</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {filteredProducts.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => handleSearch(product.title)}
                    className="text-left group hover:bg-gray-50 p-3 rounded-lg transition-colors"
                  >
                    <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-2">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <h4 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1">
                      {product.title}
                    </h4>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-gray-600">
                        {product.rating.toFixed(1)} ({product.stock || 225} reviews)
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Trending Searches - Only show when no search query */}
          {!searchQuery.trim() && trendingProducts.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Trending Searches</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {trendingProducts.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => handleSearch(product.title)}
                    className="text-left group hover:bg-gray-50 p-3 rounded-lg transition-colors"
                  >
                    <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-2">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <h4 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1">
                      {product.title}
                    </h4>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-gray-600">
                        {product.rating.toFixed(1)} ({product.stock || 225} reviews)
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Trending Collections - Only show when no search query */}
          {!searchQuery.trim() && trendingCollections.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Trending Collections</h3>
              <div className="flex flex-wrap gap-2">
                {trendingCollections.map((category, index) => {
                  const categoryName = typeof category === 'string' 
                    ? category 
                    : category.name || category.title || category.value || '';
                  const categoryValue = typeof category === 'string'
                    ? category
                    : category.value || category.slug || categoryName;
                  
                  return (
                    <button
                      key={index}
                      onClick={() => {
                        if (onCategoryChange) {
                          // Use category filter instead of search
                          onCategoryChange(categoryValue);
                          onClose();
                        } else {
                          // Fallback to search if onCategoryChange not provided
                          handleSearch(categoryName);
                        }
                      }}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-700 transition-colors capitalize"
                    >
                      {categoryName.replace(/-/g, ' ')}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Empty State - Only show when no search query and no results */}
          {!searchQuery.trim() && recentSearches.length === 0 && trendingProducts.length === 0 && trendingCollections.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Start typing to search for products</p>
            </div>
          )}

          {/* No Results */}
          {searchQuery.trim() && filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No products found for "{searchQuery}"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;

