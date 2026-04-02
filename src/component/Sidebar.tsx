import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  MessageCircle, 
  Phone, 
  
  Settings, 
  Moon, 
  Sun, 
  Search,
  Plus,
  Archive,
  Star,
  Bell,
  Users,
  X,
  Check
} from 'lucide-react';

export const Sidebar = ({ 
  contacts, 
  activeContactId, 
  onContactSelect,
  isOpen = true,
  onClose
}) => {
  const { isDark, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('chats');
  const [showNewChatMenu, setShowNewChatMenu] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [filteredContacts, setFilteredContacts] = useState(contacts);
  const searchInputRef = useRef(null);

  // Filter contacts based on search query
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredContacts(contacts);
    } else {
      const filtered = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredContacts(filtered);
    }
  }, [searchQuery, contacts]);

  const getStatusColor = (status) => {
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

  const getLastMessagePreview = (contact) => {
    const previews = [
      "Hey there! How are you doing?",
      "Thanks for the help earlier 👍",
      "Are we still meeting tomorrow?",
      "Check out this cool article I found",
      "Happy birthday! 🎉",
      "Can you send me those files?",
      "Great job on the presentation!",
      "Let's grab coffee sometime ☕"
    ];
    return previews[Math.floor(Math.random() * previews.length)];
  };

  const clearSearch = () => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  };

  const newChatOptions = [
    { icon: MessageCircle, label: 'New Chat', action: () => console.log('New chat') },
    { icon: Users, label: 'New Group', action: () => console.log('New group') },
    { icon: Star, label: 'Starred Messages', action: () => console.log('Starred') },
  ];

  const settingsOptions = [
    { icon: Bell, label: 'Notifications', action: () => console.log('Notifications') },
    { icon: Archive, label: 'Archived Chats', action: () => console.log('Archived') },
    { icon: Settings, label: 'Settings', action: () => console.log('Settings') },
  ];

  const onlineCount = contacts.filter(c => c.status === 'online').length;

  const handleContactSelect = (contactId) => {
    onContactSelect(contactId);
    if (onClose) {
      onClose();
    }
  };

  return (
    <>
      {isOpen && onClose && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar - Fixed height container */}
      <div className={`
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:relative fixed left-0 top-0 z-50
        w-full h-full flex flex-col
        border-r backdrop-blur-sm transition-all duration-300 
        ${isDark 
          ? 'bg-gray-900/95 border-gray-700/50' 
          : 'bg-white/95 border-gray-200/50'
        } shadow-lg
      `}>
        
        <div className={`flex-shrink-0 p-3 sm:p-4 border-b backdrop-blur-sm transition-all duration-300 ${
          isDark ? 'border-gray-700/50' : 'border-gray-200/50'
        }`}>
          
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div className="flex items-center space-x-2 sm:space-x-3">
        
              
              <h1 className={`text-lg sm:text-xl font-bold transition-all duration-300 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`} style={{ fontFamily: 'Roboto, sans-serif' }}>
                ChatApp
              </h1>
              
              <div className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-xs font-medium ${
                isDark ? 'bg-green-500/20 text-green-300' : 'bg-green-500/20 text-green-600'
              }`}>
                {onlineCount} online
              </div>
            </div>
            
            <div className="flex items-center space-x-1">
              <div className="relative">
                <button
                  onClick={() => setShowNewChatMenu(!showNewChatMenu)}
                  className={`p-1.5 sm:p-2 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 ${
                    showNewChatMenu 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                      : isDark 
                        ? 'hover:bg-gray-800 text-gray-400 hover:text-white hover:shadow-lg' 
                        : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900 hover:shadow-md'
                  }`}
                  title="New chat"
                  style={{ minHeight: '30px', minWidth: '30px' }}
                >
                  <div className={`transition-transform duration-300 ${showNewChatMenu ? 'rotate-45' : ''}`}>
                    <Plus size={16} className="sm:w-[18px] sm:h-[18px]" />
                  </div>
                </button>
                
                {/* New Chat Menu */}
                {showNewChatMenu && (
                  <>
                    <div 
                      className="fixed inset-0 z-10"
                      onClick={() => setShowNewChatMenu(false)}
                    />
                    <div className={`absolute right-0 top-full mt-2 w-44 sm:w-48 rounded-2xl border shadow-2xl z-20 overflow-hidden ${
                      isDark ? 'bg-gray-800/95 border-gray-700/50' : 'bg-white/95 border-gray-200/50'
                    } backdrop-blur-md animate-slide-down`}>
                      {newChatOptions.map((option, index) => (
                        <button
                          key={option.label}
                          onClick={() => {
                            option.action();
                            setShowNewChatMenu(false);
                          }}
                          className={`w-full flex items-center space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 text-left transition-all duration-200 text-sm ${
                            isDark ? 'text-gray-300 hover:text-white hover:bg-gray-700/50' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                          }`}
                          style={{ 
                            animationDelay: `${index * 50}ms`,
                            minHeight: '30px'
                          }}
                        >
                          <option.icon size={16} className="sm:w-[18px] sm:h-[18px] flex-shrink-0" />
                          <span className="font-medium">{option.label}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <button
                onClick={toggleTheme}
                className={`p-1.5 sm:p-2 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 ${
                  isDark 
                    ? 'hover:bg-yellow-500/20 text-gray-400 hover:text-yellow-300 hover:shadow-lg' 
                    : 'hover:bg-blue-500/20 text-gray-600 hover:text-blue-600 hover:shadow-md'
                }`}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                style={{ minHeight: '30px', minWidth: '30px' }}
              >
                {isDark ? <Sun size={16} className="sm:w-[18px] sm:h-[18px]" /> : <Moon size={16} className="sm:w-[18px] sm:h-[18px]" />}
              </button>
              
              <div className="relative">
                <button
                  onClick={() => setShowSettingsMenu(!showSettingsMenu)}
                  className={`p-1.5 sm:p-2 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 ${
                    showSettingsMenu
                      ? 'bg-gray-600 text-white'
                      : isDark 
                        ? 'hover:bg-gray-800 text-gray-400 hover:text-white hover:shadow-lg' 
                        : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900 hover:shadow-md'
                  }`}
                  title="Settings"
                  style={{ minHeight: '30px', minWidth: '30px' }}
                >
                  <Settings size={16} className={`sm:w-[18px] sm:h-[18px] transition-transform duration-300 ${showSettingsMenu ? 'rotate-90' : ''}`} />
                </button>
                
                {showSettingsMenu && (
                  <>
                    <div 
                      className="fixed inset-0 z-10"
                      onClick={() => setShowSettingsMenu(false)}
                    />
                    <div className={`absolute right-0 top-full mt-2 w-44 sm:w-48 rounded-2xl border shadow-2xl z-20 overflow-hidden ${
                      isDark ? 'bg-gray-800/95 border-gray-700/50' : 'bg-white/95 border-gray-200/50'
                    } backdrop-blur-md animate-slide-down`}>
                      {settingsOptions.map((option, index) => (
                        <button
                          key={option.label}
                          onClick={() => {
                            option.action();
                            setShowSettingsMenu(false);
                          }}
                          className={`w-full flex items-center space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 text-left transition-all duration-200 text-sm ${
                            isDark ? 'text-gray-300 hover:text-white hover:bg-gray-700/50' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                          }`}
                          style={{ 
                            animationDelay: `${index * 50}ms`,
                            minHeight: '30px'
                          }}
                        >
                          <option.icon size={16} className="sm:w-[18px] sm:h-[18px] flex-shrink-0" />
                          <span className="font-medium">{option.label}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          
          <div className="relative group">
            <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${
              isDark ? 'text-gray-400 group-focus-within:text-blue-400' : 'text-gray-500 group-focus-within:text-blue-600'
            }`} />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className={`w-full pl-10 pr-10 py-2.5 sm:py-3 rounded-2xl border-2 transition-all duration-300 text-sm sm:text-base ${
                isDark 
                  ? 'bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-blue-500/70 focus:bg-gray-800' 
                  : 'bg-gray-50/50 border-gray-300/50 text-gray-900 placeholder-gray-500 focus:border-blue-600/70 focus:bg-white'
              } focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:shadow-lg backdrop-blur-sm`}
              style={{ fontSize: '16px' }} 
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 ${
                  isDark ? 'hover:bg-gray-700 text-gray-400 hover:text-white' : 'hover:bg-gray-200 text-gray-500 hover:text-gray-700'
                }`}
                style={{ minHeight: '32px', minWidth: '32px' }}
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        <div className={`flex-shrink-0 px-3 sm:px-4 py-2 sm:py-3 border-b transition-all duration-300 ${
          isDark ? 'border-gray-700/50' : 'border-gray-200/50'
        }`}>
          <div className="flex space-x-1 rounded-xl p-1">
            {[
              { key: 'chats', icon: MessageCircle, label: 'Chats' },
              { key: 'calls', icon: Phone, label: 'Calls' },
              { key: 'groups', icon: Users, label: 'Groups' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 flex items-center justify-center py-2 px-2 sm:px-3 rounded-lg transition-all duration-300 ${
                  activeTab === tab.key
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 transform scale-105'
                    : isDark 
                      ? 'hover:bg-gray-700/50 text-gray-400 hover:text-white' 
                      : 'hover:bg-white/50 text-gray-600 hover:text-gray-900'
                }`}
                style={{ minHeight: '30px' }}
              >
                <tab.icon size={14} className="sm:w-4 sm:h-4" />
                <span className="ml-1 sm:ml-2 text-xs sm:text-sm font-medium hidden xs:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

   <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
          {searchQuery && (
            <div className={`flex-shrink-0 px-3 sm:px-4 py-2 text-xs sm:text-sm ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {filteredContacts.length} result{filteredContacts.length !== 1 ? 's' : ''} for "{searchQuery}"
            </div>
          )}
          
          <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-gray-600">
            {filteredContacts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full px-4 py-8">
                <Search size={40} className={`sm:w-12 sm:h-12 mb-3 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                <p className={`text-center text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {searchQuery ? 'No contacts found' : 'No conversations yet'}
                </p>
                <p className={`text-xs sm:text-sm text-center mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                  {searchQuery ? 'Try a different search term' : 'Start a new conversation'}
                </p>
              </div>
            ) : (
              <div className="space-y-0.5 sm:space-y-1 p-1 sm:p-2">
                {filteredContacts.map((contact, index) => (
                  <div
                    key={contact.id}
                    onClick={() => handleContactSelect(contact.id)}
                    className={`relative flex items-center p-2.5 sm:p-4 mx-1 sm:mx-2 rounded-xl sm:rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] animate-slide-in ${
                      activeContactId === contact.id
                        ? isDark 
                          ? 'bg-gradient-to-r from-blue-600/20 to-blue-700/10 border border-blue-500/30 shadow-lg shadow-blue-600/20' 
                          : 'bg-gradient-to-r from-blue-50 to-blue-100/50 border border-blue-600/30 shadow-lg shadow-blue-600/10'
                        : isDark 
                          ? 'hover:bg-gray-800/50 hover:shadow-lg' 
                          : 'hover:bg-gray-50/50 hover:shadow-md'
                    }`}
                    style={{ 
                      animationDelay: `${index * 50}ms`,
                      minHeight: '72px'
                    }}
                  >
                    <div className="relative flex-shrink-0">
                      <img
                        src={contact.avatar}
                        alt={contact.name}
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover ring-2 ring-transparent group-hover:ring-blue-500/30 transition-all duration-300"
                      />
                      <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 sm:border-3 ${
                        isDark ? 'border-gray-900' : 'border-white'
                      } ${getStatusColor(contact.status)} ${contact.status === 'online' ? 'animate-pulse' : ''}`}>
                        {contact.status === 'online' && (
                          <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30"></div>
                        )}
                      </div>
                    </div>
                    
                    <div className="ml-2.5 sm:ml-3 flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5 sm:mb-1">
                        <h3 className={`font-semibold text-sm sm:text-base truncate transition-colors duration-300 ${
                          isDark ? 'text-white' : 'text-gray-900'
                        }`} style={{ fontFamily: 'Roboto, sans-serif' }}>
                          {contact.name}
                        </h3>
                        <span className={`text-xs flex-shrink-0 ml-2 ${
                          isDark ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          {contact.status === 'online' ? 'now' : '2m'}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <p className={`text-xs sm:text-sm truncate transition-colors duration-300 pr-2 ${
                          isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {getLastMessagePreview(contact)}
                        </p>
                        {Math.random() > 0.5 && (
                          <div className="flex items-center space-x-1 flex-shrink-0">
                            <Check size={10} className={`sm:w-3 sm:h-3 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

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
          
          @keyframes slide-in {
            from { 
              opacity: 0; 
              transform: translateX(-20px); 
            }
            to { 
              opacity: 1; 
              transform: translateX(0); 
            }
          }
          
          .animate-slide-down {
            animation: slide-down 0.2s ease-out;
          }
          
          .animate-slide-in {
            animation: slide-in 0.3s ease-out;
          }
          
          .border-3 {
            border-width: 3px;
          }
          
          .scrollbar-thin {
            scrollbar-width: thin;
          }
          
          .scrollbar-thumb-gray-400::-webkit-scrollbar-thumb {
            background-color: rgb(156, 163, 175);
            border-radius: 9999px;
          }
          
          .scrollbar-thumb-gray-600::-webkit-scrollbar-thumb {
            background-color: rgb(75, 85, 99);
            border-radius: 9999px;
          }
          
          .scrollbar-thin::-webkit-scrollbar {
            width: 6px;
          }

          /* Better scrollbar appearance */
          .scrollbar-thin::-webkit-scrollbar-track {
            background: transparent;
          }
          
          .scrollbar-thin::-webkit-scrollbar-thumb:hover {
            background-color: rgb(107, 114, 128);
          }

          /* Mobile-specific optimizations */
          @media (max-width: 767px) {
            /* Hide scrollbar on mobile */
            .scrollbar-thin::-webkit-scrollbar {
              display: none;
            }
            
            .scrollbar-thin {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
            
            /* Ensure proper touch targets */
            button {
              min-height: 30px !important;
              min-width: 30px !important;
            }
            
            /* Better tap highlighting */
            button {
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0.1);
              -webkit-touch-callout: none;
              -webkit-user-select: none;
              user-select: none;
            }
            
            /* Prevent zoom on input focus */
            input {
              font-size: 16px !important;
              -webkit-text-size-adjust: 100%;
              -moz-text-size-adjust: 100%;
              -ms-text-size-adjust: 100%;
            }
            
            /* Smooth scrolling */
            .overflow-y-auto {
              -webkit-overflow-scrolling: touch;
              scroll-behavior: smooth;
            }
            
            /* Better contact list spacing */
            .space-y-0\\.5 > * + * {
              margin-top: 0.125rem;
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

          /* Small screen tab labels */
          @media (max-width: 374px) {
            .xs\\:inline {
              display: inline;
            }
          }
          
          @media (min-width: 375px) {
            .xs\\:inline {
              display: inline;
            }
          }
          
          /* Accessibility improvements */
          @media (prefers-reduced-motion: reduce) {
            .animate-slide-down,
            .animate-slide-in,
            .animate-pulse,
            .animate-ping {
              animation: none;
            }
            
            .transition-all,
            .transition-transform {
              transition: none;
            }
          }
          
          /* High contrast mode support */
          @media (prefers-contrast: high) {
            .shadow-lg {
              box-shadow: 0 0 0 2px currentColor;
            }
            
            .border {
              border-width: 2px;
            }
          }

          /* Force proper height calculation */
          .min-h-0 {
            min-height: 0;
          }
        `
      }} />
    </>
  );
};