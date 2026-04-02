import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { MessageBubble } from './MessageBubble';
import { Send, Smile, Plus, Image, FileText, Mic } from 'lucide-react';
import { currentUserId } from '../utils/mockData';
import { getAutoReply } from '../utils/autoReply';

export const ChatArea = ({ contact, messages, onSendMessage }) => {
  const { isDark } = useTheme();
  const [newMessage, setNewMessage] = useState('');
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 100)}px`;
    }
  }, [newMessage]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim(), contact.id);
      
      // Show typing indicator
      setIsTyping(true);
      
      // Auto-reply after a short delay
      setTimeout(() => {
        setIsTyping(false);
        const autoReply = getAutoReply(newMessage.trim());
        onSendMessage(autoReply, currentUserId);
      }, 1000 + Math.random() * 2000);
      
      setNewMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleAttachment = (type) => {
    setShowAttachMenu(false);
    
    if (type === 'Photo') {
      // Create a file input for photos
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = (e) => {
        const files = e.target.files;
        if (files && files[0]) {
          console.log('Selected photo:', files[0]);
          onSendMessage(`📷 Shared a photo: ${files[0].name}`, contact.id);
        }
      };
      input.click();
    } else if (type === 'Document') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.pdf,.doc,.docx,.txt';
      input.onchange = (e) => {
        const files = e.target.files;
        if (files && files[0]) {
          console.log('Selected document:', files[0]);
          onSendMessage(`📄 Shared a document: ${files[0].name}`, contact.id);
        }
      };
      input.click();
    } else if (type === 'Audio') {
      console.log('Audio recording feature');
      onSendMessage(`🎤 Started voice message`, contact.id);
    }
  };

  const attachmentOptions = [
    { icon: Image, label: 'Photo', color: 'text-purple-500' },
    { icon: FileText, label: 'Document', color: 'text-blue-500' },
    { icon: Mic, label: 'Audio', color: 'text-green-500' },
  ];

  return (
    <div className="flex-1 flex flex-col h-full relative overflow-hidden">
      {/* Messages Area */}
      <div className={`flex-1 overflow-y-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4 transition-all duration-300 ${
        isDark 
          ? 'bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900' 
          : 'bg-gradient-to-b from-gray-50 via-white to-gray-50'
      }`}>
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full px-4">
            <div className="text-center animate-fade-in max-w-sm">
              <div className="relative group">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 rounded-full bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-105">
                  <span className="text-xl sm:text-2xl font-medium text-white tracking-wide" style={{ fontFamily: 'Roboto, sans-serif' }}>
                    {contact.name.charAt(0)}
                  </span>
                </div>
                <div className="absolute -inset-2 bg-gradient-to-br from-blue-500/20 to-indigo-700/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <h3 className={`text-lg sm:text-xl font-semibold mb-2 sm:mb-3 transition-colors duration-300 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`} style={{ fontFamily: 'Roboto, sans-serif' }}>
                Welcome to your chat with {contact.name}
              </h3>
              
              <p className={`text-xs sm:text-sm leading-relaxed transition-colors duration-300 ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Send a message to start your conversation.<br className="hidden sm:block" />
                <span className="block sm:inline">Share photos, documents, or just say hello!</span>
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-1">
            {messages.map((message, index) => (
              <div key={message.id} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                <MessageBubble message={message} />
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start mb-4">
                <div className={`flex items-center px-4 py-3 rounded-2xl max-w-xs ${
                  isDark ? 'bg-gray-700' : 'bg-gray-200'
                }`}>
                  <div className="flex space-x-1">
                    <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? 'bg-gray-400' : 'bg-gray-500'}`} style={{ animationDelay: '0ms' }}></div>
                    <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? 'bg-gray-400' : 'bg-gray-500'}`} style={{ animationDelay: '150ms' }}></div>
                    <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? 'bg-gray-400' : 'bg-gray-500'}`} style={{ animationDelay: '300ms' }}></div>
                  </div>
                  <span className={`ml-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {contact.name} is typing...
                  </span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Message Input Area */}
      <div className={`px-3 sm:px-4 md:px-6 py-3 sm:py-4 border-t backdrop-blur-sm transition-all duration-300 ${
        isDark 
          ? 'bg-gray-900/95 border-gray-700/50' 
          : 'bg-white/95 border-gray-200/50'
      }`}>
        {/* Attachment Menu */}
        {showAttachMenu && (
          <div className="mb-3 sm:mb-4 px-2 sm:px-0">
            <div className={`flex flex-wrap sm:inline-flex items-center gap-2 sm:space-x-2 sm:space-y-0 p-2 rounded-2xl backdrop-blur-sm border transition-all duration-300 ${
              isDark 
                ? 'bg-gray-800/90 border-gray-600/50' 
                : 'bg-white/90 border-gray-300/50'
            } shadow-lg animate-slide-up`}>
              {attachmentOptions.map((option, index) => (
                <button
                  key={option.label}
                  onClick={() => handleAttachment(option.label)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-xl transition-all duration-200 hover:scale-105 flex-1 sm:flex-none justify-center sm:justify-start ${
                    isDark 
                      ? 'hover:bg-gray-700/50 text-gray-300 hover:text-white' 
                      : 'hover:bg-gray-100/50 text-gray-600 hover:text-gray-900'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <option.icon size={18} className={option.color} />
                  <span className="text-sm font-medium">{option.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Row */}
        <div className="flex items-end space-x-2 sm:space-x-3">
          {/* Attachment Button */}
          <div className="relative flex-shrink-0">
            <button
              onClick={() => setShowAttachMenu(!showAttachMenu)}
              className={`p-2.5 sm:p-3 rounded-2xl transition-all duration-300 transform hover:scale-110 ${
                showAttachMenu
                  ? 'bg-blue-600 text-white shadow-lg'
                  : isDark 
                    ? 'hover:bg-gray-800 text-gray-400 hover:text-white hover:shadow-lg' 
                    : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900 hover:shadow-md'
              }`}
            >
              <div className={`transition-transform duration-300 ${showAttachMenu ? 'rotate-45' : ''}`}>
                <Plus size={18} className="sm:w-5 sm:h-5" />
              </div>
            </button>
          </div>
          
          {/* Text Input Container */}
          <div className="flex-1 relative min-w-0">
            <div className={`relative rounded-2xl border-2 transition-all duration-300 ${
              isDark 
                ? 'bg-gray-800/50 border-gray-600/50 focus-within:border-blue-500/70 focus-within:bg-gray-800' 
                : 'bg-gray-50/50 border-gray-300/50 focus-within:border-blue-600/70 focus-within:bg-white'
            } focus-within:shadow-lg backdrop-blur-sm`}>
              <textarea
                ref={textareaRef}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 pr-10 sm:pr-12 bg-transparent rounded-2xl resize-none transition-all duration-300 text-sm sm:text-base ${
                  isDark 
                    ? 'text-white placeholder-gray-400' 
                    : 'text-gray-900 placeholder-gray-500'
                } focus:outline-none`}
                style={{ 
                  fontFamily: 'Roboto, sans-serif',
                  maxHeight: '100px',
                  minHeight: '44px',
                  lineHeight: '1.4'
                }}
                rows={1}
              />
              
              {/* Emoji Button */}
              <button className={`absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 p-1.5 sm:p-2 rounded-xl transition-all duration-200 hover:scale-110 ${
                isDark 
                  ? 'hover:bg-gray-700/50 text-gray-400 hover:text-yellow-400' 
                  : 'hover:bg-gray-100/50 text-gray-600 hover:text-yellow-600'
              }`}>
                <Smile size={16} className="sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
          
          {/* Send Button */}
          <button
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className={`p-2.5 sm:p-3 rounded-2xl transition-all duration-300 transform hover:scale-110 disabled:hover:scale-100 flex-shrink-0 ${
              newMessage.trim()
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl'
                : isDark
                  ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-200/50 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send size={16} className={`sm:w-5 sm:h-5 ${newMessage.trim() ? 'animate-pulse' : ''}`} />
          </button>
        </div>
      </div>

      {/* CSS Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          @keyframes slide-up {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          .animate-fade-in {
            animation: fade-in 0.8s ease-out;
          }
          
          .animate-slide-up {
            animation: slide-up 0.4s ease-out forwards;
          }
          
          /* Mobile-specific styles */
          @media (max-width: 767px) {
            /* Ensure proper touch targets */
            button {
              min-height: 30px;
              min-width: 30px;
            }
            
            /* Prevent zoom on input focus on iOS */
            input, textarea {
              font-size: 16px !important;
            }
            
            /* Hide scrollbar on mobile */
            .overflow-y-auto::-webkit-scrollbar {
              display: none;
            }
            
            .overflow-y-auto {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          }
          
          /* Smooth scrolling */
          .overflow-y-auto {
            scroll-behavior: smooth;
            -webkit-overflow-scrolling: touch;
          }
        `
      }} />
    </div>
  );
};