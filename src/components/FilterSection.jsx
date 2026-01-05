import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const FilterSection = ({ 
  categories, 
  selectedCategory, 
  onCategoryChange, 
  sortOption, 
  onSortChange,
  totalProducts,
  onClearFilters,
  hasSearchQuery = false
}) => {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const sortOptions = [
    { value: 'default', label: 'Default' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating-desc', label: 'Highest Rating' },
    { value: 'discount-desc', label: 'Highest Discount' },
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setIsCategoryOpen(false);
      setIsSortOpen(false);
    };

    if (isCategoryOpen || isSortOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isCategoryOpen, isSortOpen]);

  // Check if any filters are active
  const hasActiveFilters = selectedCategory !== 'all' || sortOption !== 'default' || hasSearchQuery;

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left: Product Count & Category Filter */}
        <div className="flex items-center gap-4 flex-wrap">
          {/* Product Count */}
          <div className="text-sm text-gray-600">
            <span className="font-medium text-gray-900">{totalProducts}</span> products found
          </div>

          {/* Category Filter */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsCategoryOpen(!isCategoryOpen);
                setIsSortOpen(false);
              }}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="text-sm font-medium">
                {selectedCategory === 'all' 
                  ? 'All Categories' 
                  : selectedCategory.replace(/-/g, ' ')}
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Category Dropdown */}
            {isCategoryOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-20 max-h-96 overflow-y-auto">
                <button
                  onClick={() => {
                    onCategoryChange('all');
                    setIsCategoryOpen(false);
                  }}
                  className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors ${
                    selectedCategory === 'all' ? 'bg-primary-50 text-primary-600 font-medium' : 'text-gray-700'
                  }`}
                >
                  All Categories
                </button>
                {categories.map((category, index) => {
                  // Extract category name - handle both string and object formats
                  let categoryName = '';
                  let categoryValue = '';
                  
                  if (typeof category === 'string') {
                    categoryName = category;
                    categoryValue = category;
                  } else if (typeof category === 'object' && category !== null) {
                    // If it's an object, try to get name or value property
                    categoryName = category.name || category.title || category.value || category.category || '';
                    categoryValue = category.value || category.slug || category.id || categoryName;
                  } else {
                    categoryName = String(category || '');
                    categoryValue = categoryName;
                  }
                  
                  // Use index as fallback key if categoryValue is empty
                  const key = categoryValue || `category-${index}`;
                  
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        onCategoryChange(categoryValue);
                        setIsCategoryOpen(false);
                      }}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors capitalize ${
                        selectedCategory === categoryValue ? 'bg-primary-50 text-primary-600 font-medium' : 'text-gray-700'
                      }`}
                    >
                      {categoryName.replace(/-/g, ' ')}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right: Sort Options */}
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsSortOpen(!isSortOpen);
              setIsCategoryOpen(false);
            }}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
          >
            <span className="text-sm font-medium">
              Sort: {sortOptions.find(opt => opt.value === sortOption)?.label}
            </span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isSortOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Sort Dropdown */}
          {isSortOpen && (
            <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-20">
              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    onSortChange(option.value);
                    setIsSortOpen(false);
                  }}
                  className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors ${
                    sortOption === option.value ? 'bg-primary-50 text-primary-600 font-medium' : 'text-gray-700'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && onClearFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterSection;