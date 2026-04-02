import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  Phone, 
  Video, 
  MoreVertical, 
  Search, 
  Bell, 
  Star, 
  Archive, 
  Trash2,
  Info,
  ArrowLeft
} from 'lucide-react';

export const ChatHeader = ({ 
  contact, 
  onVideoCall, 
  onBack 
}) => {
  const { isDark } = useTheme();
  const [showDropdown, setShowDropdown] = useState(false);
  const [isCallHovered, setIsCallHovered] = useState(false);
  const [isVideoHovered, setIsVideoHovered] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'online':
        return 'text-green-500';
      case 'away':
        return 'text-yellow-500';
      case 'offline':
        return 'text-gray-400';
      default:
        return 'text-gray-400';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'online':
        return 'bg-green-500 shadow-green-500/30';
      case 'away':
        return 'bg-yellow-500 shadow-yellow-500/30';
      case 'offline':
        return 'bg-gray-400';
      default:
        return 'bg-gray-400';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'online':
        return 'Online';
      case 'away':
        return 'Away';
      case 'offline':
        return contact.lastSeen || 'Offline';
      default:
        return 'Unknown';
    }
  };

  const dropdownOptions = [
    { icon: Info, label: 'Contact info', action: () => console.log('Contact info') },
    { icon: Bell, label: 'Mute notifications', action: () => console.log('Mute') },
    { icon: Search, label: 'Search in chat', action: () => console.log('Search') },
    { icon: Star, label: 'Add to favorites', action: () => console.log('Favorite') },
    { icon: Archive, label: 'Archive chat', action: () => console.log('Archive') },
    { icon: Trash2, label: 'Delete chat', action: () => console.log('Delete'), danger: true },
  ];

  return (
    <div className={`relative px-3 sm:px-4 md:px-6 py-3 sm:py-4 border-b backdrop-blur-sm transition-all duration-300 ${
      isDark 
        ? 'bg-gray-900/95 border-gray-700/50 shadow-lg' 
        : 'bg-white/95 border-gray-200/50 shadow-sm'
    }`}>
      <div className="flex items-center justify-between">
        {/* Left Section - Contact Info */}
        <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
          {/* Mobile Back Button */}
          {onBack && (
            <button
              onClick={onBack}
              className={`md:hidden p-2 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95 ${
                isDark 
                  ? 'hover:bg-gray-800 text-gray-400 hover:text-white' 
                  : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
              }`}
              style={{ minHeight: '40px', minWidth: '40px' }}
            >
              <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
            </button>
          )}

          {/* Avatar with Status */}
          <div className="relative group flex-shrink-0">
            <div className="relative">
              <img
                src={contact.avatar}
                alt={contact.name}
                className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover ring-2 ring-transparent group-hover:ring-blue-500/30 transition-all duration-300 cursor-pointer"
              />
              {/* Enhanced Status Indicator */}
              <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 sm:border-3 transition-all duration-300 ${
                isDark ? 'border-gray-900' : 'border-white'
              } ${getStatusBg(contact.status)} ${contact.status === 'online' ? 'shadow-lg animate-pulse' : ''}`}>
                {contact.status === 'online' && (
                  <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30"></div>
                )}
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-1 sm:space-x-2">
              <h2 className={`font-semibold text-sm sm:text-base md:text-lg truncate transition-all duration-300 ${
                isDark ? 'text-white group-hover:text-blue-300' : 'text-gray-900 group-hover:text-blue-600'
              }`} style={{ fontFamily: 'Roboto, sans-serif' }}>
                {contact.name}
              </h2>
              {contact.status === 'online' && (
                <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-500 animate-pulse shadow-lg shadow-green-500/50 flex-shrink-0`}></div>
              )}
            </div>
            
            <div className="flex items-center space-x-1">
              <p className={`text-xs sm:text-sm font-medium transition-all duration-300 truncate ${
                getStatusColor(contact.status)
              }`}>
                {getStatusText(contact.status)}
              </p>
              {contact.status === 'online' && (
                <span className={`text-xs hidden sm:inline ${isDark ? 'text-gray-400' : 'text-gray-500'} truncate`}>
                  • Tap to view profile
                </span>
              )}
            </div>
          </div>
        </div>
        
        {/* Right Section - Action Buttons */}
        <div className="flex items-center space-x-1">
          {/* Voice Call Button */}
          <button
            onMouseEnter={() => setIsCallHovered(true)}
            onMouseLeave={() => setIsCallHovered(false)}
            className={`p-2 sm:p-3 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 ${
              isCallHovered
                ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                : isDark 
                  ? 'hover:bg-gray-800 text-gray-400 hover:text-white' 
                  : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
            }`}
            title="Voice call"
            style={{ minHeight: '44px', minWidth: '44px' }}
          >
            <Phone 
              size={16} 
              className={`sm:w-5 sm:h-5 transition-transform duration-200 ${isCallHovered ? 'animate-bounce' : ''}`} 
            />
          </button>

          {/* Video Call Button */}
          <button
            onClick={onVideoCall}
            onMouseEnter={() => setIsVideoHovered(true)}
            onMouseLeave={() => setIsVideoHovered(false)}
            className={`p-2 sm:p-3 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 ${
              isVideoHovered
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                : isDark 
                  ? 'hover:bg-gray-800 text-gray-400 hover:text-white' 
                  : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
            }`}
            title="Video call"
            style={{ minHeight: '44px', minWidth: '44px' }}
          >
            <Video 
              size={16} 
              className={`sm:w-5 sm:h-5 transition-transform duration-200 ${isVideoHovered ? 'animate-pulse' : ''}`} 
            />
          </button>

          {/* More Options Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className={`p-2 sm:p-3 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 ${
                showDropdown
                  ? 'bg-gray-600 text-white'
                  : isDark 
                    ? 'hover:bg-gray-800 text-gray-400 hover:text-white' 
                    : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
              }`}
              title="More options"
              style={{ minHeight: '44px', minWidth: '44px' }}
            >
              <MoreVertical 
                size={16} 
                className={`sm:w-5 sm:h-5 transition-transform duration-200 ${showDropdown ? 'rotate-90' : ''}`} 
              />
            </button>

            {/* Dropdown Menu */}
            {showDropdown && (
              <>
                {/* Backdrop */}
                <div 
                  className="fixed inset-0 z-10"
                  onClick={() => setShowDropdown(false)}
                />
                
                {/* Menu */}
                <div className={`absolute right-0 top-full mt-2 w-48 sm:w-56 rounded-2xl border shadow-2xl z-20 overflow-hidden transition-all duration-300 ${
                  isDark 
                    ? 'bg-gray-800/95 border-gray-700/50 backdrop-blur-md' 
                    : 'bg-white/95 border-gray-200/50 backdrop-blur-md'
                } animate-slide-down`}>
                  {dropdownOptions.map((option, index) => (
                    <button
                      key={option.label}
                      onClick={() => {
                        option.action();
                        setShowDropdown(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 text-left transition-all duration-200 text-sm sm:text-base ${
                        option.danger
                          ? 'text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
                          : isDark
                            ? 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                            : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                      } ${index === 0 ? 'rounded-t-2xl' : ''} ${index === dropdownOptions.length - 1 ? 'rounded-b-2xl' : ''}`}
                      style={{ 
                        animationDelay: `${index * 50}ms`,
                        minHeight: '44px'
                      }}
                    >
                      <option.icon size={16} className="sm:w-[18px] sm:h-[18px] flex-shrink-0" />
                      <span className="font-medium truncate">{option.label}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* CSS Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes slide-down {
            from { 
              opacity: 0; 
              transform: translateY(-10px) scale(0.95); 
            }
            to { 
              opacity: 1; 
              transform: translateY(0) scale(1); 
            }
          }
          
          .animate-slide-down {
            animation: slide-down 0.2s ease-out;
          }
          
          .border-3 {
            border-width: 3px;
          }
          
          /* Mobile-specific optimizations */
          @media (max-width: 767px) {
            /* Ensure proper touch targets */
            button {
              min-height: 30px !important;
              min-width: 30px !important;
            }
            
            /* Prevent text zoom on iOS */
            * {
              -webkit-text-size-adjust: 100%;
              -moz-text-size-adjust: 100%;
              -ms-text-size-adjust: 100%;
            }
            
            /* Smooth animations for mobile */
            .transition-all {
              transition-duration: 200ms;
            }
            
            /* Better tap highlighting */
            button {
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0.1);
              -webkit-touch-callout: none;
              -webkit-user-select: none;
              user-select: none;
            }
          }
          
          /* Tablet optimizations */
          @media (min-width: 768px) and (max-width: 1024px) {
            .space-x-2 > * + * {
              margin-left: 0.75rem;
            }
            
            .space-x-3 > * + * {
              margin-left: 1rem;
            }
          }
          
          /* Accessibility improvements */
          @media (prefers-reduced-motion: reduce) {
            .animate-bounce,
            .animate-pulse,
            .animate-ping {
              animation: none;
            }
            
            .transition-all {
              transition: none;
            }
          }
          
          /* High contrast mode support */
          @media (prefers-contrast: high) {
            .shadow-lg {
              box-shadow: 0 0 0 2px currentColor;
            }
          }
        `
      }} />
    </div>
  );
};