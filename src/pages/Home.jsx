import { useState, useEffect } from 'react';
import { productService } from '../services/api';
import Navbar from '../components/Navbar';
import SearchModal from '../components/SearchModal';
import FilterSection from '../components/FilterSection';
import ProductCard from '../components/ProductCard';
import { SkeletonGrid } from '../components/SkeletonCard';
import Pagination from '../components/Pagination';
import QuickViewModal from '../components/QuickViewModal';
import Footer from '../components/Footer';
import { AlertCircle } from 'lucide-react';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Quick View Modal State
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Search Modal State
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  // Filter & Sort States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOption, setSortOption] = useState('default');

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  // Fetch initial data
  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch categories
      const categoriesData = await productService.getCategories();
      // Ensure categories is an array of strings
      const categoriesArray = Array.isArray(categoriesData) 
        ? categoriesData 
        : categoriesData?.categories || [];
      setCategories(categoriesArray);

      // Fetch all products (limit 100 for demo)
      const productsData = await productService.getAllProducts(100, 0);
      setProducts(productsData.products);
      setFilteredProducts(productsData.products);
    } catch (err) {
      setError('Failed to load products. Please try again later.');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle Search
  const handleSearch = async (query) => {
    setSearchQuery(query);
    setCurrentPage(1);

    if (!query.trim()) {
      applyFiltersAndSort(products, selectedCategory, sortOption);
      return;
    }

    try {
      setLoading(true);
      const searchResults = await productService.searchProducts(query);
      setProducts(searchResults.products);
      applyFiltersAndSort(searchResults.products, selectedCategory, sortOption);
    } catch (err) {
      console.error('Search error:', err);
      setError('Failed to search products.');
    } finally {
      setLoading(false);
    }
  };

  // Handle Category Change
  const handleCategoryChange = async (category) => {
    setSelectedCategory(category);
    setSearchQuery(''); // Reset search query when category changes
    setCurrentPage(1);

    try {
      setLoading(true);
      setError(null);
      
      if (category === 'all') {
        const productsData = await productService.getAllProducts(100, 0);
        setProducts(productsData.products);
        applyFiltersAndSort(productsData.products, category, sortOption);
      } else {
        // Ensure category is in the correct format (lowercase, with hyphens)
        const categorySlug = typeof category === 'string' 
          ? category.toLowerCase().replace(/\s+/g, '-')
          : category;
        const categoryProducts = await productService.getProductsByCategory(categorySlug);
        setProducts(categoryProducts.products);
        applyFiltersAndSort(categoryProducts.products, categorySlug, sortOption);
      }
    } catch (err) {
      console.error('Category filter error:', err);
      setError('Failed to filter products.');
    } finally {
      setLoading(false);
    }
  };

  // Handle Sort Change
  const handleSortChange = (option) => {
    setSortOption(option);
    setCurrentPage(1);
    applyFiltersAndSort(products, selectedCategory, option);
  };

  // Handle Clear All Filters
  const handleClearFilters = async () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortOption('default');
    setCurrentPage(1);

    try {
      setLoading(true);
      setError(null);
      const productsData = await productService.getAllProducts(100, 0);
      setProducts(productsData.products);
      setFilteredProducts(productsData.products);
    } catch (err) {
      console.error('Error clearing filters:', err);
      setError('Failed to clear filters.');
    } finally {
      setLoading(false);
    }
  };

  // Apply Filters and Sorting
  const applyFiltersAndSort = (productList, category, sort) => {
    let filtered = [...productList];

    // Apply sorting
    switch (sort) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount-desc':
        filtered.sort((a, b) => b.discountPercentage - a.discountPercentage);
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  };

  // Pagination Logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  // Handle Quick View
  const handleQuickView = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onSearchClick={() => setIsSearchModalOpen(true)} />

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-amber-100 to-orange-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Discover Amazing Products
              </h1>
              <p className="text-lg text-gray-600">
                Find the perfect items from our curated collection
              </p>
            </div>
            <div className="w-full md:w-auto">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400"
                alt="Shopping"
                className="rounded-lg shadow-lg w-full md:w-64 h-48 object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Section */}
        <FilterSection
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          sortOption={sortOption}
          onSortChange={handleSortChange}
          totalProducts={filteredProducts.length}
          onClearFilters={handleClearFilters}
          hasSearchQuery={!!searchQuery}
        />

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Products Grid */}
        {loading ? (
          <SkeletonGrid count={12} />
        ) : currentProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {currentProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product}
                  onQuickView={handleQuickView}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">No products found</p>
            <p className="text-gray-500 mt-2">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>
      
      {/* Quick View Modal */}
      <QuickViewModal 
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={closeModal}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        onSearch={handleSearch}
        onCategoryChange={handleCategoryChange}
        products={products}
        categories={categories}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;