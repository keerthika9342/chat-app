import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { currentUserId } from '../utils/mockData';
import { 
  Check, 
  CheckCheck, 
  Copy, 
  Reply, 
  MoreHorizontal, 
  Smile,
  Edit,
  Trash2
} from 'lucide-react';

export const MessageBubble = ({ 
  message, 
  onReply, 
  onEdit, 
  onDelete 
}) => {
  const { isDark } = useTheme();
  const [showActions, setShowActions] = useState(false);
  const [showReactions, setShowReactions] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [copied, setCopied] = useState(false);
  const [longPressed, setLongPressed] = useState(false);
  const messageRef = useRef(null);
  const longPressTimer = useRef(null);
  
  const isCurrentUser = message.senderId === currentUserId;
  
  const timestamp = message.timestamp.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  const formatTimestamp = () => {
    const now = new Date();
    const messageDate = new Date(message.timestamp);
    const diffInMinutes = Math.floor((now.getTime() - messageDate.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return timestamp;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy message');
    }
  };

  const reactions = ['❤️', '😂', '👍', '😮', '😢', '😡'];
  const messageReactions = message.reactions || {};

  const handleReaction = (emoji) => {
    console.log(`Reacted with ${emoji} to message ${message.id}`);
    setShowReactions(false);
  };

  // Mobile long press handlers
  const handleTouchStart = () => {
    longPressTimer.current = setTimeout(() => {
      setLongPressed(true);
      setShowActions(true);
      // Haptic feedback if available
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
    }, 500);
  };

  const handleTouchEnd = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
    setLongPressed(false);
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (longPressTimer.current) {
        clearTimeout(longPressTimer.current);
      }
    };
  }, []);

  // Check if message is delivered/read (mock logic)
  const getMessageStatus = () => {
    if (!isCurrentUser) return null;
    
    const now = new Date();
    const messageTime = new Date(message.timestamp);
    const diffMinutes = (now.getTime() - messageTime.getTime()) / (1000 * 60);
    
    if (diffMinutes > 5) return 'read';
    if (diffMinutes > 1) return 'delivered';
    return 'sent';
  };

  const messageStatus = getMessageStatus();

  const getMessageBubbleStyle = () => {
    if (isCurrentUser) {
      return `bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg shadow-green-500/25`;
    } else {
      return isDark
        ? 'bg-gradient-to-br from-gray-700 to-gray-800 text-white shadow-lg shadow-gray-900/25'
        : 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-900 shadow-lg shadow-gray-200/50';
    }
  };

  return (
    <div 
      className={`group flex mb-2 sm:mb-3 ${isCurrentUser ? 'justify-end' : 'justify-start'} animate-slide-in px-2 sm:px-0`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowActions(false);
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      <div className={`relative flex ${isCurrentUser ? 'flex-row-reverse' : 'flex-row'} items-end space-x-1 sm:space-x-2 max-w-[85%] sm:max-w-[75%] md:max-w-md lg:max-w-lg`}>
        
        {/* Desktop Message Actions (Hover) */}
        {(isHovered || showActions) && (
          <div className={`hidden sm:flex items-center space-x-1 ${isCurrentUser ? 'mr-2' : 'ml-2'} opacity-0 group-hover:opacity-100 transition-all duration-300`}>
            <button
              onClick={handleCopy}
              className={`p-1.5 rounded-full transition-all duration-200 hover:scale-110 ${
                copied ? 'bg-green-500 text-white' : isDark ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-200 text-gray-600'
              }`}
              title={copied ? 'Copied!' : 'Copy message'}
            >
              <Copy size={12} />
            </button>
            
            {onReply && (
              <button
                onClick={() => onReply(message)}
                className={`p-1.5 rounded-full transition-all duration-200 hover:scale-110 ${
                  isDark ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-200 text-gray-600'
                }`}
                title="Reply"
              >
                <Reply size={12} />
              </button>
            )}
            
            <button
              onClick={() => setShowReactions(!showReactions)}
              className={`p-1.5 rounded-full transition-all duration-200 hover:scale-110 ${
                isDark ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-200 text-gray-600'
              }`}
              title="Add reaction"
            >
              <Smile size={12} />
            </button>
            
            {isCurrentUser && (
              <div className="relative">
                <button
                  onClick={() => setShowActions(!showActions)}
                  className={`p-1.5 rounded-full transition-all duration-200 hover:scale-110 ${
                    isDark ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-200 text-gray-600'
                  }`}
                  title="More options"
                >
                  <MoreHorizontal size={12} />
                </button>
                
                {/* Message Actions Dropdown */}
                {showActions && (
                  <div className={`absolute ${isCurrentUser ? 'right-0' : 'left-0'} top-full mt-1 w-28 sm:w-32 rounded-lg border shadow-lg z-10 ${
                    isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                  }`}>
                    {onEdit && (
                      <button
                        onClick={() => onEdit(message)}
                        className={`w-full flex items-center space-x-2 px-2 sm:px-3 py-2 text-xs sm:text-sm hover:bg-opacity-50 ${
                          isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <Edit size={10} className="sm:w-3 sm:h-3" />
                        <span>Edit</span>
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(message.id)}
                        className="w-full flex items-center space-x-2 px-2 sm:px-3 py-2 text-xs sm:text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <Trash2 size={10} className="sm:w-3 sm:h-3" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Mobile Actions Bottom Sheet */}
        {showActions && (
          <div className="sm:hidden fixed inset-0 z-50 flex items-end">
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-black/50"
              onClick={() => setShowActions(false)}
            />
            
            {/* Actions Sheet */}
            <div className={`w-full rounded-t-3xl p-4 pb-6 animate-slide-up ${
              isDark ? 'bg-gray-800' : 'bg-white'
            }`}>
              <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4"></div>
              
              <div className="grid grid-cols-4 gap-4 mb-4">
                <button
                  onClick={() => {
                    handleCopy();
                    setShowActions(false);
                  }}
                  className={`flex flex-col items-center p-3 rounded-2xl transition-colors ${
                    isDark ? 'hover:bg-gray-700 active:bg-gray-600' : 'hover:bg-gray-100 active:bg-gray-200'
                  }`}
                  style={{ minHeight: '80px' }}
                >
                  <Copy size={24} className={copied ? 'text-green-500' : isDark ? 'text-gray-300' : 'text-gray-600'} />
                  <span className={`text-xs mt-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                    {copied ? 'Copied' : 'Copy'}
                  </span>
                </button>
                
                {onReply && (
                  <button
                    onClick={() => {
                      onReply(message);
                      setShowActions(false);
                    }}
                    className={`flex flex-col items-center p-3 rounded-2xl transition-colors ${
                      isDark ? 'hover:bg-gray-700 active:bg-gray-600' : 'hover:bg-gray-100 active:bg-gray-200'
                    }`}
                    style={{ minHeight: '80px' }}
                  >
                    <Reply size={24} className={isDark ? 'text-gray-300' : 'text-gray-600'} />
                    <span className={`text-xs mt-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Reply</span>
                  </button>
                )}
                
                <button
                  onClick={() => {
                    setShowReactions(!showReactions);
                    setShowActions(false);
                  }}
                  className={`flex flex-col items-center p-3 rounded-2xl transition-colors ${
                    isDark ? 'hover:bg-gray-700 active:bg-gray-600' : 'hover:bg-gray-100 active:bg-gray-200'
                  }`}
                  style={{ minHeight: '80px' }}
                >
                  <Smile size={24} className={isDark ? 'text-gray-300' : 'text-gray-600'} />
                  <span className={`text-xs mt-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>React</span>
                </button>
                
                {isCurrentUser && onEdit && (
                  <button
                    onClick={() => {
                      onEdit(message);
                      setShowActions(false);
                    }}
                    className={`flex flex-col items-center p-3 rounded-2xl transition-colors ${
                      isDark ? 'hover:bg-gray-700 active:bg-gray-600' : 'hover:bg-gray-100 active:bg-gray-200'
                    }`}
                    style={{ minHeight: '80px' }}
                  >
                    <Edit size={24} className={isDark ? 'text-gray-300' : 'text-gray-600'} />
                    <span className={`text-xs mt-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Edit</span>
                  </button>
                )}
              </div>
              
              {isCurrentUser && onDelete && (
                <button
                  onClick={() => {
                    onDelete(message.id);
                    setShowActions(false);
                  }}
                  className="w-full flex items-center justify-center space-x-2 p-3 rounded-2xl bg-red-500/10 text-red-500 hover:bg-red-500/20 active:bg-red-500/30 transition-colors"
                  style={{ minHeight: '56px' }}
                >
                  <Trash2 size={20} />
                  <span>Delete Message</span>
                </button>
              )}
            </div>
          </div>
        )}

        {showReactions && (
          <div className={`absolute ${isCurrentUser ? 'right-0' : 'left-0'} ${
            showActions ? 'bottom-full mb-2' : '-top-12'
          } flex items-center space-x-1 px-2 py-1 rounded-full border shadow-lg z-20 backdrop-blur-sm ${
            isDark ? 'bg-gray-800/90 border-gray-700' : 'bg-white/90 border-gray-200'
          } animate-scale-in`}>
            {reactions.map((emoji) => (
              <button
                key={emoji}
                onClick={() => handleReaction(emoji)}
                className="p-1 hover:scale-125 active:scale-110 transition-transform duration-200 text-base sm:text-lg"
                style={{ minHeight: '32px', minWidth: '32px' }}
              >
                {emoji}
              </button>
            ))}
          </div>
        )}

        <div 
          ref={messageRef}
          className={`relative px-3 sm:px-4 py-2 sm:py-3 rounded-2xl transition-all duration-300 hover:shadow-xl active:scale-[0.98] sm:hover:scale-[1.02] ${
            getMessageBubbleStyle()
          } ${isCurrentUser ? 'rounded-br-md' : 'rounded-bl-md'} ${longPressed ? 'scale-[0.98]' : ''}`}
        >
          <div className="space-y-1">
            <p className="text-sm leading-relaxed break-words select-text" style={{ fontFamily: 'Roboto, sans-serif' }}>
              {message.content}
            </p>
            
            <div className={`flex items-center justify-between space-x-2 ${isCurrentUser ? 'flex-row-reverse' : 'flex-row'}`}>
              <span className={`text-xs font-medium ${
                isCurrentUser 
                  ? 'text-green-100' 
                  : isDark 
                    ? 'text-gray-400' 
                    : 'text-gray-500'
              }`}>
                {formatTimestamp()}
              </span>
              
              {isCurrentUser && messageStatus && (
                <div className="flex items-center space-x-1">
                  {messageStatus === 'sent' && (
                    <Check size={10} className="sm:w-3 sm:h-3 text-green-200" />
                  )}
                  {messageStatus === 'delivered' && (
                    <CheckCheck size={10} className="sm:w-3 sm:h-3 text-green-200" />
                  )}
                  {messageStatus === 'read' && (
                    <CheckCheck size={10} className="sm:w-3 sm:h-3 text-green-300" />
                  )}
                </div>
              )}
            </div>
          </div>
          
          {/* Message Tail */}
          <div className={`absolute bottom-0 ${
            isCurrentUser 
              ? 'right-0 translate-x-1' 
              : 'left-0 -translate-x-1'
          } w-0 h-0 border-solid ${
            isCurrentUser
              ? 'border-l-6 sm:border-l-8 border-l-green-600 border-t-6 sm:border-t-8 border-t-transparent'
              : isDark
                ? 'border-r-6 sm:border-r-8 border-r-gray-700 border-t-6 sm:border-t-8 border-t-transparent'
                : 'border-r-6 sm:border-r-8 border-r-gray-200 border-t-6 sm:border-t-8 border-t-transparent'
          }`} />
        </div>

        {/* Message Reactions Display */}
        {Object.keys(messageReactions).length > 0 && (
          <div className={`absolute -bottom-2 ${isCurrentUser ? 'right-2 sm:right-4' : 'left-2 sm:left-4'} flex space-x-1`}>
            {Object.entries(messageReactions).map(([emoji, count]) => (
              <div
                key={emoji}
                className={`flex items-center space-x-1 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-xs border ${
                  isDark ? 'bg-gray-800 border-gray-700 text-gray-300' : 'bg-white border-gray-300 text-gray-700'
                } shadow-sm`}
              >
                <span className="text-xs sm:text-sm">{emoji}</span>
                <span className="text-xs">{count}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CSS Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes slide-in {
            from { 
              opacity: 0; 
              transform: translateY(10px); 
            }
            to { 
              opacity: 1; 
              transform: translateY(0); 
            }
          }
          
          @keyframes scale-in {
            from { 
              opacity: 0; 
              transform: scale(0.8); 
            }
            to { 
              opacity: 1; 
              transform: scale(1); 
            }
          }
          
          @keyframes slide-up {
            from { 
              opacity: 0; 
              transform: translateY(100%); 
            }
            to { 
              opacity: 1; 
              transform: translateY(0); 
            }
          }
          
          .animate-slide-in {
            animation: slide-in 0.3s ease-out;
          }
          
          .animate-scale-in {
            animation: scale-in 0.2s ease-out;
          }
          
          .animate-slide-up {
            animation: slide-up 0.3s ease-out;
          }
          
          .border-6 {
            border-width: 6px;
          }
          
          /* Mobile-specific optimizations */
          @media (max-width: 767px) {
            /* Ensure proper touch targets */
            button {
              min-height: 30px;
              min-width: 30px;
            }
            
            /* Better tap highlighting */
            button {
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0.1);
              -webkit-touch-callout: none;
              -webkit-user-select: none;
              user-select: none;
            }
            
            /* Improve text selection */
            .select-text {
              -webkit-user-select: text;
              user-select: text;
            }
            
            /* Smoother animations on mobile */
            .transition-all {
              transition-duration: 200ms;
            }
            
            /* Better scrolling */
            .overflow-hidden {
              -webkit-overflow-scrolling: touch;
            }
          }
          
          /* Accessibility improvements */
          @media (prefers-reduced-motion: reduce) {
            .animate-slide-in,
            .animate-scale-in,
            .animate-slide-up {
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
        `
      }} />
    </div>
  );
};