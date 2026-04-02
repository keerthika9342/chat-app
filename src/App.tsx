import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Sidebar } from './component/Sidebar';
import { ChatHeader } from './component/ChatHeader';
import { ChatArea } from './component/ChatArea';
import { VideoCallModal } from './component/VideoCallModal';
import { mockContacts, mockConversations, currentUserId } from './utils/mockData';
import { useTheme } from './context/ThemeContext';
import { Menu } from 'lucide-react';

const AppContent = () => {
  const { isDark } = useTheme();
  // CHANGED: Set initial activeContactId to null to show contacts page first
  const [activeContactId, setActiveContactId] = useState(null);
  const [conversations, setConversations] = useState(mockConversations);
  const [isVideoCallOpen, setIsVideoCallOpen] = useState(false);
  // CHANGED: Start with sidebar open to show contacts initially
  const [showSidebar, setShowSidebar] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Detect if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      
      // CHANGED: Only hide sidebar on mobile if there's an active contact AND sidebar should be hidden
      if (mobile && activeContactId) {
        setShowSidebar(false);
      } else if (!mobile) {
        // On desktop, always show sidebar
        setShowSidebar(true);
      } else if (mobile && !activeContactId) {
        // On mobile with no active contact, always show sidebar (contacts page)
        setShowSidebar(true);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [activeContactId]);

  const activeContact = mockContacts.find(contact => contact.id === activeContactId);
  const activeConversation = conversations.find(conv => conv.contactId === activeContactId);

  const handleContactSelect = (contactId) => {
    setActiveContactId(contactId);
    
    // On mobile, hide sidebar when contact is selected
    if (isMobile) {
      setShowSidebar(false);
    }
  };

  const handleBackToContacts = () => {
    if (isMobile) {
      setActiveContactId(null);
      setShowSidebar(true);
    }
  };

  const handleSendMessage = (content, receiverId) => {
    if (!activeContactId) return;

    const newMessage = {
      id: `msg-${Date.now()}-${Math.random()}`,
      senderId: receiverId === currentUserId ? activeContactId : currentUserId,
      receiverId: receiverId === currentUserId ? currentUserId : activeContactId,
      content,
      timestamp: new Date(),
      isRead: false
    };

    setConversations(prev => 
      prev.map(conv => {
        if (conv.contactId === activeContactId) {
          return {
            ...conv,
            messages: [...conv.messages, newMessage],
            lastMessage: newMessage
          };
        }
        return conv;
      })
    );
  };

  const handleVideoCall = () => {
    setIsVideoCallOpen(true);
  };

  return (
    <div className={`flex h-screen overflow-hidden transition-colors duration-200 ${
      isDark ? 'bg-gray-900' : 'bg-gray-100'
    }`} style={{ fontFamily: 'Roboto, sans-serif' }}>
      
   
     
      {/* Sidebar */}
      <div className={`
        ${isMobile ? 'fixed inset-y-0 left-0 z-50' : 'relative flex-shrink-0'}
        ${showSidebar || !isMobile ? 'translate-x-0' : '-translate-x-full'}
        transition-transform duration-300 ease-in-out
        ${isMobile ? 'w-full' : 'w-80'}
      `}>
        <Sidebar
          contacts={mockContacts}
          activeContactId={activeContactId}
          onContactSelect={handleContactSelect}
          isOpen={showSidebar}
          onClose={isMobile ? () => setShowSidebar(false) : undefined}
        />
      </div>

      {/* Mobile Backdrop */}
      {isMobile && showSidebar && (
        <div 
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setShowSidebar(false)}
        />
      )}

      {/* Main Chat Area */}
      <div className={`
        flex-1 flex flex-col
        ${isMobile && showSidebar ? 'hidden' : 'flex'}
        ${!activeContact && !isMobile ? 'items-center justify-center' : ''}
      `}>
        {activeContact ? (
          <>
            <ChatHeader 
              contact={activeContact} 
              onVideoCall={handleVideoCall}
              onBack={isMobile ? handleBackToContacts : undefined}
            />
            <ChatArea
              contact={activeContact}
              messages={activeConversation?.messages || []}
              onSendMessage={handleSendMessage}
            />
          </>
        ) : (
          /* Welcome Screen - Only shown when no contact selected */
          <div className={`flex-1 flex items-center justify-center p-4 sm:p-8 transition-colors duration-200 
         
      ` }>
            <div className="text-center max-w-md">
              <div className={`w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-4 sm:mb-6 rounded-full flex items-center justify-center ${
                isDark 
                  ? 'bg-gradient-to-br from-blue-600 to-indigo-700' 
                  : 'bg-gradient-to-br from-blue-500 to-indigo-600'
              } shadow-2xl`}>
                <span className="text-xl sm:text-2xl md:text-3xl text-white font-bold">💬</span>
              </div>
              
              <h2 className={`text-lg sm:text-xl md:text-2xl font-semibold mb-3 sm:mb-4 transition-colors duration-200 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Welcome to ChatApp
              </h2>
              
              <p className={`text-sm sm:text-base mb-6 transition-colors duration-200 ${
                isDark ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {isMobile 
                  ? 'Tap a contact to start chatting'
                  : 'Select a conversation to start chatting'
                }
              </p>
              
              {/* Mobile: Show button to open contacts */}
              {isMobile && (
                <button
                  onClick={() => setShowSidebar(true)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-medium shadow-lg hover:bg-blue-700 active:scale-95 transition-all duration-200"
                >
                  View Contacts
                </button>
              )}
              
              {/* Desktop: Show contact count */}
              {!isMobile && (
                <div className={`text-sm ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  {mockContacts.length} contacts available
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Video Call Modal */}
      {activeContact && (
        <VideoCallModal
          contact={activeContact}
          isOpen={isVideoCallOpen}
          onClose={() => setIsVideoCallOpen(false)}
        />
      )}
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;