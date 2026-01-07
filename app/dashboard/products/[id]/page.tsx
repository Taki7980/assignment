'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Chip, Rating, ImageList, ImageListItem } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useProductsStore } from '@/app/store/productsStore';
import LoadingSpinner from '@/app/components/common/LoadingSpinner';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { currentProduct, isLoading, fetchProductById } = useProductsStore();
  const productId = Number(params.id);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (productId) {
      fetchProductById(productId);
    }
    // FIXME: this could be cleaner
  }, [productId, fetchProductById]);

  useEffect(() => {
    if (currentProduct?.images) {
      setSelectedImage(0);
    }
  }, [currentProduct]);

  if (isLoading || !currentProduct) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-4 sm:space-y-6 animate-fade-in">
      {/* Back Button */}
      <button
        onClick={() => router.push('/dashboard/products')}
        className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm sm:text-base"
      >
        <ArrowBackIcon className="text-lg sm:text-xl" />
        <span>Back to Products</span>
      </button>

      {/* Main Content */}
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 p-4 sm:p-6 lg:p-8">
          {/* Image Section */}
          <div className="space-y-3 sm:space-y-4">
            <div className="bg-gray-50 rounded-xl p-3 sm:p-4 flex items-center justify-center min-h-[250px] sm:min-h-[300px] lg:min-h-[400px]">
              <img
                src={currentProduct.images[selectedImage]}
                alt={currentProduct.title}
                className="max-w-full max-h-[300px] sm:max-h-[400px] lg:max-h-[500px] object-contain rounded-lg"
              />
            </div>
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {currentProduct.images.map((image, index) => (
                <div
                  key={`${currentProduct.id}-image-${index}-${image}`}
                  onClick={() => setSelectedImage(index)}
                  className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? 'border-blue-500 shadow-md scale-105'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${currentProduct.title} ${index + 1}`}
                    className="w-full h-16 sm:h-20 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-4 sm:space-y-6">
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">
                {currentProduct.title}
              </h1>

              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <Rating value={currentProduct.rating} precision={0.1} readOnly size="medium" className="sm:!text-2xl" />
                <span className="text-base sm:text-lg font-semibold text-gray-600">
                  ({currentProduct.rating})
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-3 sm:gap-4 mb-4 sm:mb-6">
                <span className="text-3xl sm:text-4xl font-bold text-blue-600">
                  ${currentProduct.price}
                </span>
                {currentProduct.discountPercentage > 0 && (
                  <Chip
                    label={`${currentProduct.discountPercentage}% OFF`}
                    className="bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold"
                    sx={{
                      height: '32px',
                      fontSize: '0.875rem',
                    }}
                  />
                )}
              </div>

              <div className="flex items-center gap-3 mb-6">
                <Chip
                  label={currentProduct.category}
                  className="bg-blue-100 text-blue-700 font-semibold"
                />
                <Chip
                  label={currentProduct.brand}
                  variant="outlined"
                  className="border-gray-300 text-gray-700"
                />
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 sm:pt-6">
              <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 sm:mb-3">Description</h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{currentProduct.description}</p>
            </div>

            <div className="border-t border-gray-200 pt-4 sm:pt-6">
              <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 sm:mb-4">Product Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                  <p className="text-xs sm:text-sm text-gray-500 mb-1">Stock</p>
                  <p className="text-base sm:text-lg font-semibold text-gray-800">
                    {currentProduct.stock} units
                  </p>
                </div>
                {currentProduct.weight && (
                  <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                    <p className="text-xs sm:text-sm text-gray-500 mb-1">Weight</p>
                    <p className="text-base sm:text-lg font-semibold text-gray-800">
                      {currentProduct.weight} kg
                    </p>
                  </div>
                )}
                {currentProduct.dimensions && (
                  <div className="bg-gray-50 rounded-lg p-3 sm:p-4 sm:col-span-2">
                    <p className="text-sm text-gray-500 mb-1">Dimensions (W × H × D)</p>
                    <p className="text-lg font-semibold text-gray-800">
                      {currentProduct.dimensions.width} × {currentProduct.dimensions.height} ×{' '}
                      {currentProduct.dimensions.depth} cm
                    </p>
                  </div>
                )}
                {currentProduct.warrantyInformation && (
                  <div className="bg-blue-50 rounded-lg p-3 sm:p-4 sm:col-span-2">
                    <p className="text-xs sm:text-sm text-blue-600 font-semibold mb-1">Warranty</p>
                    <p className="text-sm sm:text-base text-gray-800">{currentProduct.warrantyInformation}</p>
                  </div>
                )}
                {currentProduct.shippingInformation && (
                  <div className="bg-green-50 rounded-lg p-3 sm:p-4 sm:col-span-2">
                    <p className="text-xs sm:text-sm text-green-600 font-semibold mb-1">Shipping</p>
                    <p className="text-sm sm:text-base text-gray-800">{currentProduct.shippingInformation}</p>
                  </div>
                )}
                {currentProduct.returnPolicy && (
                  <div className="bg-purple-50 rounded-lg p-3 sm:p-4 sm:col-span-2">
                    <p className="text-xs sm:text-sm text-purple-600 font-semibold mb-1">Return Policy</p>
                    <p className="text-sm sm:text-base text-gray-800">{currentProduct.returnPolicy}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
