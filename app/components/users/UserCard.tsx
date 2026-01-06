import { Avatar } from '@mui/material';
import { User } from '@/app/types/user';
import { memo } from 'react';
import { Email as EmailIcon, Phone as PhoneIcon, Business as BusinessIcon } from '@mui/icons-material';

interface UserCardProps {
  user: User;
  onClick?: () => void;
}

const UserCard = memo(({ user, onClick }: UserCardProps) => {
  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-2xl p-6 shadow-soft hover:shadow-strong transition-all duration-300 transform hover:scale-[1.02] cursor-pointer border border-gray-100 animate-fade-in"
    >
      <div className="flex items-start gap-3 sm:gap-4">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <Avatar
            src={user.image}
            className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-blue-100 group-hover:border-blue-300 transition-colors shadow-md"
          />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full border-2 border-white"></div>
        </div>

        {/* User Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">
            {user.firstName} {user.lastName}
          </h3>
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <BusinessIcon className="text-gray-400 text-xs sm:text-sm" />
            <span className="text-xs sm:text-sm text-gray-600 font-medium truncate">
              {user.company.title}
            </span>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
              <EmailIcon className="text-gray-400 text-sm sm:text-base flex-shrink-0" />
              <span className="truncate">{user.email}</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
              <PhoneIcon className="text-gray-400 text-sm sm:text-base flex-shrink-0" />
              <span className="break-all">{user.phone}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hover Indicator */}
      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-500 font-medium">
          {user.company.name}
        </span>
        <svg
          className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transform group-hover:translate-x-1 transition-all"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </div>
  );
});

UserCard.displayName = 'UserCard';

export default UserCard;
