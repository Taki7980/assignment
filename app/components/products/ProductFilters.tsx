import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { memo } from 'react';
import { FilterList as FilterIcon } from '@mui/icons-material';

interface ProductFiltersProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const ProductFilters = memo(({
  categories,
  selectedCategory,
  onCategoryChange
}: ProductFiltersProps) => {
  return (
    <div className="mb-6 animate-fade-in">
      <div className="flex items-center gap-2 mb-2">
        <FilterIcon className="text-gray-600" />
        <label className="text-sm font-semibold text-gray-700">Filter by Category</label>
      </div>
      <FormControl fullWidth>
        <Select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          displayEmpty
          sx={{
            borderRadius: '1rem',
            backgroundColor: 'white',
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#3b82f6',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#3b82f6',
              borderWidth: '2px',
            },
            '& .MuiSelect-select': {
              padding: '0.875rem 1rem',
            },
          }}
        >
          <MenuItem value="">
            <span className="text-gray-500">All Categories</span>
          </MenuItem>
          {categories.map((category, index) => (
            <MenuItem key={`category-${category}-${index}`} value={category}>
              <span className="capitalize">{category}</span>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
});

ProductFilters.displayName = 'ProductFilters';

export default ProductFilters;
