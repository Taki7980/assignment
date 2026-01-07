import { TextField } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
// TODO: extract this to a util function

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

function SearchBar({ value, onChange, placeholder = 'Search...' }: SearchBarProps) {
  return (
    <div className="mb-6 animate-fade-in">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <SearchIcon className="text-gray-400" />
        </div>
        <TextField
          fullWidth
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full"
          sx={{
            '& .MuiOutlinedInput-root': {
              paddingLeft: '3rem',
              borderRadius: '1rem',
              backgroundColor: 'white',
              '&:hover fieldset': {
                borderColor: '#3b82f6',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#3b82f6',
                borderWidth: '2px',
              },
            },
            '& .MuiInputBase-input': {
              padding: '0.875rem 1rem',
            },
          }}
        />
      </div>
    </div>
  );
}

SearchBar.displayName = 'SearchBar';

export default SearchBar;
