'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { Pagination } from '@mui/material';
import { useProductsStore } from '@/app/store/productsStore';
import { useRouter } from 'next/navigation';
import { useDebounce } from '@/app/lib/hooks';
import SearchBar from '@/app/components/common/SearchBar';
import ProductCard from '@/app/components/products/ProductCard';
import ProductFilters from '@/app/components/products/ProductFilters';
import LoadingSpinner from '@/app/components/common/LoadingSpinner';
import { Inventory as InventoryIcon } from '@mui/icons-material';

const PRODUCTS_PER_PAGE = 12

export default function ProductsPage() {
  const router = useRouter();
  const {
    products,
    total,
    categories,
    isLoading,
    fetchProducts,
    searchProducts,
    fetchByCategory,
    fetchCategories,
  } = useProductsStore();
  // TODO: maybe add loading state management here

  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 500);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    console.log('Products page effect:', { page, debouncedSearch, selectedCategory });
    if (debouncedSearch) {
      searchProducts(debouncedSearch);
    } else if (selectedCategory) {
      fetchByCategory(selectedCategory);
    } else {
      const skip = (page - 1) * PRODUCTS_PER_PAGE;
      fetchProducts(PRODUCTS_PER_PAGE, skip);
    }
  }, [
    page,
    debouncedSearch,
    selectedCategory,
    fetchProducts,
    searchProducts,
    fetchByCategory,
  ]);

  // Reset to page 1 when search query changes
  useEffect(() => {
    if (debouncedSearch) {
      setPage(1);
    }
  }, [debouncedSearch]);

  const handlePageChange = useCallback((_: any, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  function handleCategoryChange(category: string) {
    setSelectedCategory(category);
    setPage(1);
    setSearchQuery('');
  }

  const handleProductClick = useCallback((id: number) => {
    router.push(`/dashboard/products/${id}`);
  }, [router]);

  const totalPages = useMemo(
    () => Math.ceil(total / PRODUCTS_PER_PAGE),
    [total]
  );

  if (isLoading && products.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <div className="w-full space-y-4 sm:space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <div className="p-2 sm:p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg sm:rounded-xl shadow-lg">
          <InventoryIcon className="text-white text-xl sm:text-2xl" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800">Products</h1>
          <p className="text-gray-500 text-xs sm:text-sm" style={{ marginTop: '4px' }}>
            {total} {total === 1 ? 'product' : 'products'} available
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-soft border border-gray-100">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search products by name or description..."
        />

        <ProductFilters
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
      </div>

      {/* Products Grid */}
      {products.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <ProductCard
                  product={product}
                  onClick={() => handleProductClick(product.id)}
                />
              </div>
            ))}
          </div>

          {/* Pagination */}
          {!searchQuery && !selectedCategory && totalPages > 1 && (
            <div className="flex justify-center mt-6 sm:mt-8">
              <div className="bg-white rounded-xl p-3 sm:p-4 shadow-soft border border-gray-100">
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={handlePageChange}
                  color="primary"
                  size="medium"
                  sx={{
                    '& .MuiPaginationItem-root': {
                      fontSize: { xs: '0.875rem', sm: '1rem' },
                      minWidth: { xs: '32px', sm: '40px' },
                      height: { xs: '32px', sm: '40px' },
                    },
                    '& .Mui-selected': {
                      backgroundColor: '#3b82f6 !important',
                      color: 'white',
                    },
                  }}
                />
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="bg-white rounded-xl sm:rounded-2xl p-8 sm:p-12 text-center shadow-soft border border-gray-100">
          <InventoryIcon className="text-gray-300 text-4xl sm:text-6xl mx-auto mb-3 sm:mb-4" />
          <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">No products found</h3>
          <p className="text-gray-500 text-sm sm:text-base">
            {searchQuery || selectedCategory
              ? 'Try adjusting your search or filter criteria'
              : 'No products available at the moment'}
          </p>
        </div>
      )}
    </div>
  );
}
