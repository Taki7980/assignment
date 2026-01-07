import { Rating, Chip } from '@mui/material';
import { Product } from '@/app/types/product';
// TODO: maybe add debounce here later

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

const ProductCard = ({ product, onClick }: ProductCardProps) => {
  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-strong transition-all duration-300 transform hover:scale-[1.02] cursor-pointer border border-gray-100 flex flex-col h-full animate-fade-in"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-100">
        <div className="aspect-square w-full relative">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {product.discountPercentage > 0 && (
            <div className="absolute top-3 right-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-scale-in">
              -{product.discountPercentage}%
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-2 sm:mb-3">
          <Rating value={product.rating} precision={0.1} size="small" readOnly />
          <span className="text-xs sm:text-sm text-gray-500 font-medium">
            ({product.rating})
          </span>
        </div>

        {/* Price and Category */}
        <div className="mt-auto space-y-2 sm:space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xl sm:text-2xl font-bold text-blue-600">
                ${product.price}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Chip
              label={product.category}
              size="small"
              className="bg-blue-50 text-blue-700 border-blue-200"
              sx={{
                fontWeight: 500,
                fontSize: { xs: '0.7rem', sm: '0.75rem' },
                height: { xs: '20px', sm: '24px' },
              }}
            />
            {product.brand && (
              <span className="text-xs text-gray-500 font-medium truncate">
                {product.brand}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

ProductCard.displayName = 'ProductCard';

export default ProductCard;
