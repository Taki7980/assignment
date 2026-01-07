'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Pagination,
} from '@mui/material';
import { useUsersStore } from '@/app/store/usersStore';
import { useRouter } from 'next/navigation';
import { useDebounce } from '@/app/lib/hooks';
import SearchBar from '@/app/components/common/SearchBar';
import UserCard from '@/app/components/users/UserCard';
import LoadingSpinner from '@/app/components/common/LoadingSpinner';
import { People as PeopleIcon } from '@mui/icons-material';
// keeping this for later
import { Button } from '@mui/material';

const USERS_PER_PAGE = 10; // TODO: make this configurable

export default function UsersPage() {
  const router = useRouter();
  const { users, total, isLoading, fetchUsers, searchUsers } = useUsersStore();
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 500);
  const [isMobile, setIsMobile] = useState(false);
  // keeping this for later
  const loading = isLoading;

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
    // TODO: this could be cleaner
  }, []);

  useEffect(() => {
    if (debouncedSearch) {
      searchUsers(debouncedSearch);
    } else {
      const skip = (page - 1) * USERS_PER_PAGE;
      // const skip = page * limit; // alternative calculation
      fetchUsers(USERS_PER_PAGE, skip);
    }
  }, [page, debouncedSearch, fetchUsers, searchUsers]);

  // Reset to page 1 when search query changes
  useEffect(() => {
    if (debouncedSearch) {
      setPage(1);
    }
  }, [debouncedSearch]);

  function handlePageChange(_: any, value: number) {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const handleRowClick = useCallback((id: number) => {
    router.push(`/dashboard/users/${id}`);
  }, [router]);

  const totalPages = useMemo(() => Math.ceil(total / USERS_PER_PAGE), [total]);

  if (isLoading && users.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <div className="w-full space-y-4 sm:space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <div className="p-2 sm:p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg sm:rounded-xl shadow-lg">
          <PeopleIcon className="text-white text-xl sm:text-2xl" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800">Users</h1>
          <p className="text-gray-500 text-xs sm:text-sm">
            {total} {total === 1 ? 'user' : 'users'} registered
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-soft border border-gray-100">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search users by name, email, or username..."
        />
      </div>

      {/* Users List */}
      {users.length > 0 ? (
        <>
          {isMobile ? (
            <div className="grid grid-cols-1 gap-4">
              {users.map((user, index) => (
                <div
                  key={user.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <UserCard user={user} onClick={() => handleRowClick(user.id)} />
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHead>
                    <TableRow className="bg-gradient-to-r from-blue-50 to-cyan-50">
                      <TableCell className="font-semibold text-gray-700">Name</TableCell>
                      <TableCell className="font-semibold text-gray-700">Email</TableCell>
                      <TableCell className="font-semibold text-gray-700">Gender</TableCell>
                      <TableCell className="font-semibold text-gray-700">Phone</TableCell>
                      <TableCell className="font-semibold text-gray-700">Company</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow
                        key={user.id}
                        onClick={() => handleRowClick(user.id)}
                        className="cursor-pointer hover:bg-blue-50 transition-colors border-b border-gray-100"
                        sx={{
                          '&:last-child td': { borderBottom: 0 },
                        }}
                      >
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <img
                              src={user.image}
                              alt={`${user.firstName} ${user.lastName}`}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <span className="font-medium text-gray-800">
                              {user.firstName} {user.lastName}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-gray-600">{user.email}</TableCell>
                        <TableCell>
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium capitalize">
                            {user.gender}
                          </span>
                        </TableCell>
                        <TableCell className="text-gray-600">{user.phone}</TableCell>
                        <TableCell className="text-gray-600">{user.company.name}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}

          {/* Pagination */}
          {!searchQuery && totalPages > 1 && (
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
          <PeopleIcon className="text-gray-300 text-4xl sm:text-6xl mx-auto mb-3 sm:mb-4" />
          <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">No users found</h3>
          <p className="text-gray-500 text-sm sm:text-base">
            {searchQuery
              ? 'Try adjusting your search criteria'
              : 'No users available at the moment'}
          </p>
        </div>
      )}
    </div>
  );
}
