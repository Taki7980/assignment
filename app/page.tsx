'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CircularProgress } from '@mui/material';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push('/login');
  }, [router]);

  return (
    <div className="flex justify-center items-center h-screen w-full bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800">
      <div className="text-center">
        <CircularProgress size={60} sx={{ color: 'white' }} />
        <p className="mt-4 text-white font-medium">Redirecting...</p>
      </div>
    </div>
  );
}
