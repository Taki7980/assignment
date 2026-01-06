import { CircularProgress } from '@mui/material';

export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center min-h-[400px]">
      <div className="text-center">
        <CircularProgress size={60} sx={{ color: '#3b82f6' }} />
        <p className="mt-4 text-gray-500 font-medium">Loading...</p>
      </div>
    </div>
  );
}
