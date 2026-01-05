/**
 * Format number to currency string
 * @param {number} amount - The amount to format
 * @param {string} currency - Currency code (default: 'USD')
 * @param {string} locale - Locale string (default: 'en-US')
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'USD', locale = 'en-US') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

/**
 * Format number to currency with custom symbol
 * @param {number} amount - The amount to format
 * @param {string} symbol - Currency symbol (default: '$')
 * @param {number} decimals - Number of decimal places (default: 2)
 * @returns {string} Formatted currency string
 */
export const formatPrice = (amount, symbol = '$', decimals = 2) => {
  return `${symbol}${amount.toFixed(decimals)}`;
};

/**
 * Calculate discounted price
 * @param {number} originalPrice - Original price
 * @param {number} discountPercentage - Discount percentage
 * @returns {number} Discounted price
 */
export const calculateDiscountedPrice = (originalPrice, discountPercentage) => {
  return originalPrice - (originalPrice * discountPercentage / 100);
};

/**
 * Format category name (replace hyphens with spaces and capitalize)
 * @param {string} category - Category string
 * @returns {string} Formatted category name
 */
export const formatCategoryName = (category) => {
  if (!category) return '';
  return String(category)
    .replace(/-/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @param {string} suffix - Suffix to add (default: '...')
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength, suffix = '...') => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + suffix;
};

/**
 * Format rating to one decimal place
 * @param {number} rating - Rating value
 * @returns {string} Formatted rating
 */
export const formatRating = (rating) => {
  return rating.toFixed(1);
};

/**
 * Get stock status text
 * @param {number} stock - Stock quantity
 * @returns {object} Status object with text and color
 */
export const getStockStatus = (stock) => {
  if (stock === 0) {
    return { text: 'Out of stock', color: 'text-red-600', bgColor: 'bg-red-50' };
  }
  if (stock < 10) {
    return { text: `Only ${stock} left`, color: 'text-orange-600', bgColor: 'bg-orange-50' };
  }
  return { text: `${stock} in stock`, color: 'text-green-600', bgColor: 'bg-green-50' };
};

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Format date to locale string
 * @param {string|Date} date - Date to format
 * @param {string} locale - Locale string (default: 'en-US')
 * @returns {string} Formatted date string
 */
export const formatDate = (date, locale = 'en-US') => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString(locale);
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Generate array of numbers (useful for pagination, rating stars, etc.)
 * @param {number} start - Start number
 * @param {number} end - End number
 * @returns {number[]} Array of numbers
 */
export const range = (start, end) => {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};

