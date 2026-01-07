'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Avatar } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useUsersStore } from '@/app/store/usersStore';
import LoadingSpinner from '@/app/components/common/LoadingSpinner';
import {
  Email as EmailIcon,
  Phone as PhoneIcon,
  Business as BusinessIcon,
  LocationOn as LocationIcon,
  Person as PersonIcon,
  School as SchoolIcon,
} from '@mui/icons-material';

export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { currentUser, isLoading, fetchUserById } = useUsersStore();
  const userId = Number(params.id);

  useEffect(() => {
    if (userId) {
      fetchUserById(userId);
    }
  }, [userId, fetchUserById]);
  // TODO: add loading state for better UX

  if (isLoading || !currentUser) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-4 sm:space-y-6 animate-fade-in">
      {/* Back Button */}
      <button
        onClick={() => router.push('/dashboard/users')}
        className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm sm:text-base"
      >
        <ArrowBackIcon className="text-lg sm:text-xl" />
        <span>Back to Users</span>
      </button>

      {/* Main Content */}
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 sm:p-6 lg:p-8 text-white">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
            <Avatar
              src={currentUser.image}
              className="w-20 h-20 sm:w-24 sm:h-24 border-4 border-white/30 shadow-lg"
            />
            <div className="text-center sm:text-left">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1">
                {currentUser.firstName} {currentUser.lastName}
              </h1>
              <p className="text-blue-100 text-sm sm:text-base lg:text-lg">@{currentUser.username}</p>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Personal Information */}
            <div className="space-y-4 sm:space-y-6">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2">
                  <PersonIcon className="text-blue-600 text-lg sm:text-xl" />
                  Personal Information
                </h2>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <EmailIcon className="text-gray-400 mt-1 text-base sm:text-lg" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm text-gray-500 mb-1">Email</p>
                      <p className="text-sm sm:text-base text-gray-800 font-medium break-all">{currentUser.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <PhoneIcon className="text-gray-400 mt-1 text-base sm:text-lg" />
                    <div>
                      <p className="text-xs sm:text-sm text-gray-500 mb-1">Phone</p>
                      <p className="text-sm sm:text-base text-gray-800 font-medium">{currentUser.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <PersonIcon className="text-gray-400 mt-1 text-base sm:text-lg" />
                    <div>
                      <p className="text-xs sm:text-sm text-gray-500 mb-1">Gender</p>
                      <p className="text-sm sm:text-base text-gray-800 font-medium capitalize">
                        {currentUser.gender}
                      </p>
                    </div>
                  </div>
                  {currentUser.age && (
                    <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <PersonIcon className="text-gray-400 mt-1 text-base sm:text-lg" />
                      <div>
                        <p className="text-xs sm:text-sm text-gray-500 mb-1">Age</p>
                        <p className="text-sm sm:text-base text-gray-800 font-medium">{currentUser.age} years</p>
                      </div>
                    </div>
                  )}
                  {currentUser.birthDate && (
                    <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <PersonIcon className="text-gray-400 mt-1 text-base sm:text-lg" />
                      <div>
                        <p className="text-xs sm:text-sm text-gray-500 mb-1">Birth Date</p>
                        <p className="text-sm sm:text-base text-gray-800 font-medium">{currentUser.birthDate}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Professional Information */}
            <div className="space-y-4 sm:space-y-6">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2">
                  <BusinessIcon className="text-blue-600 text-lg sm:text-xl" />
                  Professional Information
                </h2>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <BusinessIcon className="text-blue-600 mt-1 text-base sm:text-lg" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm text-blue-600 font-semibold mb-1">Company</p>
                      <p className="text-sm sm:text-base text-gray-800 font-medium break-words">{currentUser.company.name}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <BusinessIcon className="text-blue-600 mt-1 text-base sm:text-lg" />
                    <div>
                      <p className="text-xs sm:text-sm text-blue-600 font-semibold mb-1">Title</p>
                      <p className="text-sm sm:text-base text-gray-800 font-medium">{currentUser.company.title}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <BusinessIcon className="text-blue-600 mt-1 text-base sm:text-lg" />
                    <div>
                      <p className="text-xs sm:text-sm text-blue-600 font-semibold mb-1">Department</p>
                      <p className="text-sm sm:text-base text-gray-800 font-medium">
                        {currentUser.company.department}
                      </p>
                    </div>
                  </div>
                  {currentUser.university && (
                    <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-purple-50 rounded-lg border border-purple-100">
                      <SchoolIcon className="text-purple-600 mt-1 text-base sm:text-lg" />
                      <div>
                        <p className="text-xs sm:text-sm text-purple-600 font-semibold mb-1">University</p>
                        <p className="text-sm sm:text-base text-gray-800 font-medium">{currentUser.university}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Address */}
            {currentUser.address && (
              <div className="lg:col-span-2">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2">
                  <LocationIcon className="text-blue-600 text-lg sm:text-xl" />
                  Address
                </h2>
                <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-green-50 rounded-lg border border-green-100">
                  <LocationIcon className="text-green-600 mt-1 text-base sm:text-lg flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm text-green-600 font-semibold mb-1">Full Address</p>
                    <p className="text-sm sm:text-base text-gray-800 font-medium break-words">
                      {currentUser.address.address}, {currentUser.address.city},{' '}
                      {currentUser.address.state} {currentUser.address.postalCode}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
