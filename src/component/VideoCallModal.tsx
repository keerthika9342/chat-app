import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 

  PhoneOff,
  Maximize,
  Minimize,

  Volume2,
  VolumeX,

  Circle,
  X,
  RotateCcw,
  Wifi,
  WifiOff
} from 'lucide-react';

export const VideoCallModal = ({ 
  contact, 
  isOpen, 
  onClose 
}) => {
  const { isDark } = useTheme();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [callDuration, setCallDuration] = useState(0);
  const [callStatus, setCallStatus] = useState('connecting');
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const [orientation, setOrientation] = useState('portrait');
  const [networkQuality, setNetworkQuality] = useState('excellent');
  
  const hideControlsTimeoutRef = useRef(null);
  const callStartTimeRef = useRef(null);

  // Detect orientation changes
  useEffect(() => {
    const handleOrientationChange = () => {
      const isLandscape = window.innerWidth > window.innerHeight;
      setOrientation(isLandscape ? 'landscape' : 'portrait');
    };

    handleOrientationChange();
    window.addEventListener('resize', handleOrientationChange);
    window.addEventListener('orientationchange', handleOrientationChange);

    return () => {
      window.removeEventListener('resize', handleOrientationChange);
      window.removeEventListener('orientationchange', handleOrientationChange);
    };
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.height = '100%';
      
      // Prevent zoom on iOS
      document.addEventListener('touchstart', preventDefault, { passive: false });
      document.addEventListener('touchmove', preventDefault, { passive: false });
      document.addEventListener('gesturestart', preventDefault, { passive: false });
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.position = 'unset';
      document.body.style.width = 'unset';
      document.body.style.height = 'unset';
      
      document.removeEventListener('touchstart', preventDefault);
      document.removeEventListener('touchmove', preventDefault);
      document.removeEventListener('gesturestart', preventDefault);
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.position = 'unset';
      document.body.style.width = 'unset';
      document.body.style.height = 'unset';
      
      document.removeEventListener('touchstart', preventDefault);
      document.removeEventListener('touchmove', preventDefault);
      document.removeEventListener('gesturestart', preventDefault);
    };
  }, [isOpen]);

  const preventDefault = (e) => {
    if (e.touches && e.touches.length > 1) {
      e.preventDefault();
    }
  };

  // Simulate call connection flow
  useEffect(() => {
    if (!isOpen) return;

    const connectCall = async () => {
      setCallStatus('connecting');
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setCallStatus('ringing');
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setCallStatus('connected');
      callStartTimeRef.current = new Date();
    };

    connectCall();
  }, [isOpen]);

  // Call duration timer
  useEffect(() => {
    if (callStatus !== 'connected') return;

    const interval = setInterval(() => {
      if (callStartTimeRef.current) {
        const now = new Date();
        const duration = Math.floor((now.getTime() - callStartTimeRef.current.getTime()) / 1000);
        setCallDuration(duration);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [callStatus]);

  // Auto-hide controls on mobile
  useEffect(() => {
    if (!showControls) return;

    if (hideControlsTimeoutRef.current) {
      clearTimeout(hideControlsTimeoutRef.current);
    }

    hideControlsTimeoutRef.current = setTimeout(() => {
      if (window.innerWidth < 768) { // Only auto-hide on mobile
        setShowControls(false);
      }
    }, 4000);

    return () => {
      if (hideControlsTimeoutRef.current) {
        clearTimeout(hideControlsTimeoutRef.current);
      }
    };
  }, [showControls]);

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleScreenTap = () => {
    setShowControls(!showControls);
  };

  const handleEndCall = () => {
    setCallStatus('ended');
    setTimeout(() => {
      onClose();
    }, 1000);
  };

  const getCallStatusText = () => {
    switch (callStatus) {
      case 'connecting':
        return 'Connecting...';
      case 'ringing':
        return 'Ringing...';
      case 'connected':
        return formatDuration(callDuration);
      case 'ended':
        return 'Call ended';
      default:
        return '';
    }
  };

  const getCallStatusColor = () => {
    switch (callStatus) {
      case 'connecting':
        return 'text-yellow-300';
      case 'ringing':
        return 'text-blue-300 animate-pulse';
      case 'connected':
        return 'text-green-300';
      case 'ended':
        return 'text-red-300';
      default:
        return 'text-white';
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black z-50 animate-fade-in touch-none select-none" style={{ userSelect: 'none' }}>
      <div 
        className="w-full h-full relative overflow-hidden"
        onClick={handleScreenTap}
        style={{ WebkitUserSelect: 'none', userSelect: 'none' }}
      >
        {/* Background Video Area */}
        <div className="absolute inset-0">
          <div className="w-full h-full bg-gradient-to-br from-slate-900 via-gray-900 to-black">
            {/* Animated background particles */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
              <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-purple-400 rounded-full animate-pulse"></div>
              <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-green-400 rounded-full animate-bounce"></div>
            </div>
          </div>
        </div>

        {/* Main Video Content */}
        <div className="relative h-full flex items-center justify-center">
          {callStatus === 'connected' ? (
            // Connected state - show video feeds
            <div className="w-full h-full relative">
              {/* Remote video (full screen) */}
              <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                <div className="text-center px-4">
                  <div className="relative">
                    <img
                      src={contact.avatar}
                      alt={contact.name}
                      className={`mx-auto mb-4 sm:mb-6 rounded-full object-cover shadow-2xl ring-4 ring-blue-500/30 ${
                        orientation === 'landscape' 
                          ? 'w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36' 
                          : 'w-28 h-28 sm:w-40 sm:h-40 md:w-52 md:h-52'
                      }`}
                    />
                    {callStatus === 'connected' && (
                      <div className="absolute -bottom-2 -right-2 w-6 h-6 sm:w-8 sm:h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                        <div className="w-3 h-3 sm:w-4 sm:h-4 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                  <h2 className={`font-semibold text-white mb-2 animate-slide-up ${
                    orientation === 'landscape' 
                      ? 'text-lg sm:text-xl md:text-2xl' 
                      : 'text-xl sm:text-2xl md:text-3xl'
                  }`} style={{ fontFamily: 'Roboto, sans-serif' }}>
                    {contact.name}
                  </h2>
                </div>
              </div>

              {/* Self video (picture-in-picture) */}
              <div className={`absolute transition-all duration-300 bg-gray-900 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border-2 backdrop-blur-sm ${
                orientation === 'landscape'
                  ? 'top-2 right-2 w-16 h-12 sm:top-4 sm:right-4 sm:w-24 sm:h-18'
                  : 'top-4 right-4 w-20 h-15 sm:w-28 sm:h-21 md:w-36 md:h-27'
              } ${isVideoOn ? 'border-green-500/50' : 'border-red-500/50'}`}>
                <div className="w-full h-full relative">
                  {isVideoOn ? (
                    <div className="w-full h-full bg-gradient-to-br from-blue-900 to-indigo-900 flex items-center justify-center">
                      <div className="text-center">
                        <div className={`bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-1 shadow-lg ${
                          orientation === 'landscape' ? 'w-4 h-4' : 'w-6 h-6 sm:w-8 sm:h-8'
                        }`}>
                          <span className={`text-white font-semibold ${
                            orientation === 'landscape' ? 'text-xs' : 'text-xs sm:text-sm'
                          }`}>You</span>
                        </div>
                        <div className={`bg-green-400 rounded-full mx-auto animate-pulse ${
                          orientation === 'landscape' ? 'w-1 h-1' : 'w-1.5 h-1.5'
                        }`}></div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                      <div className="text-center">
                        <VideoOff size={orientation === 'landscape' ? 10 : 16} className="text-gray-400 mx-auto mb-1" />
                        <p className={`text-gray-400 ${orientation === 'landscape' ? 'text-xs' : 'text-xs'}`}>Camera Off</p>
                      </div>
                    </div>
                  )}
                  
                  {/* Self video controls */}
                  <div className="absolute top-1 right-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFullscreen();
                      }}
                      className="p-0.5 sm:p-1 rounded-lg bg-black/50 text-white hover:bg-black/70 transition-colors duration-200"
                    >
                      {isFullscreen ? <Minimize size={6} className="sm:w-2 sm:h-2" /> : <Maximize size={6} className="sm:w-2 sm:h-2" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Connecting/Ringing state
            <div className="text-center animate-pulse-slow px-4">
              <div className="relative mb-6 sm:mb-8">
                <img
                  src={contact.avatar}
                  alt={contact.name}
                  className={`mx-auto rounded-full object-cover shadow-2xl ring-4 ring-blue-500/50 animate-scale-pulse ${
                    orientation === 'landscape' 
                      ? 'w-20 h-20 sm:w-28 sm:h-28' 
                      : 'w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44'
                  }`}
                />
                {callStatus === 'connecting' && (
                  <div className="absolute inset-0 rounded-full border-4 border-blue-500/30 animate-ping"></div>
                )}
              </div>
              <h2 className={`font-semibold text-white mb-4 ${
                orientation === 'landscape' 
                  ? 'text-lg sm:text-xl md:text-2xl' 
                  : 'text-xl sm:text-2xl md:text-3xl'
              }`} style={{ fontFamily: 'Roboto, sans-serif' }}>
                {contact.name}
              </h2>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          )}
        </div>

        {/* Top Bar - Call Status */}
        <div className={`absolute top-0 left-0 right-0 transition-all duration-300 z-10 ${
          showControls ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
        }`}>
          <div className={`flex items-center justify-between p-3 sm:p-4 md:p-6 ${
            orientation === 'landscape' ? 'py-2 sm:py-3' : ''
          }`}>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="bg-black/50 backdrop-blur-md rounded-xl sm:rounded-2xl px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 border border-white/10">
                <p className={`font-medium ${getCallStatusColor()} ${
                  orientation === 'landscape' ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
                }`}>
                  {getCallStatusText()}
                </p>
              </div>
              
              {/* Network Quality Indicator */}
              <div className="bg-black/50 backdrop-blur-md rounded-xl px-2 py-1 border border-white/10">
                <div className="flex items-center space-x-1">
                  {networkQuality === 'poor' ? (
                    <WifiOff size={10} className="sm:w-3 sm:h-3 text-red-400" />
                  ) : (
                    <Wifi size={10} className={`sm:w-3 sm:h-3 ${networkQuality === 'excellent' ? 'text-green-400' : 'text-yellow-400'}`} />
                  )}
                  <div className="flex space-x-0.5">
                    <div className={`w-0.5 h-2 rounded-full ${networkQuality !== 'poor' ? 'bg-green-400' : 'bg-gray-600'}`}></div>
                    <div className={`w-0.5 h-2.5 rounded-full ${networkQuality === 'excellent' ? 'bg-green-400' : 'bg-gray-600'}`}></div>
                    <div className={`w-0.5 h-3 rounded-full ${networkQuality === 'excellent' ? 'bg-green-400' : 'bg-gray-600'}`}></div>
                  </div>
                </div>
              </div>
              
              {isRecording && (
                <div className="bg-red-500/20 backdrop-blur-md rounded-xl px-2 sm:px-3 py-1 border border-red-500/30">
                  <div className="flex items-center space-x-1 sm:space-x-2">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className={`text-red-300 font-medium ${
                      orientation === 'landscape' ? 'text-xs' : 'text-xs sm:text-sm'
                    }`}>REC</span>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={handleEndCall}
              className={`p-2 rounded-xl bg-black/50 backdrop-blur-md text-white hover:bg-black/70 transition-all duration-200 border border-white/10 hover:scale-110 active:scale-95 ${
                orientation === 'landscape' ? 'p-1.5' : ''
              }`}
              style={{ minHeight: '44px', minWidth: '44px' }}
            >
              <X size={orientation === 'landscape' ? 14 : 18} />
            </button>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className={`absolute bottom-0 left-0 right-0 transition-all duration-300 z-10 ${
          showControls ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
        }`}>
          <div className={`flex items-center justify-center ${
            orientation === 'landscape' ? 'pb-2 sm:pb-4' : 'pb-4 sm:pb-6 md:pb-8'
          }`}>
            
            {/* Mobile Control Layout */}
            <div className={`md:hidden ${
              orientation === 'landscape' 
                ? 'flex items-center space-x-2 bg-black/50 backdrop-blur-md rounded-full px-3 py-2'
                : 'grid grid-cols-5 gap-2 sm:gap-3 bg-black/50 backdrop-blur-md rounded-3xl px-4 sm:px-6 py-3 sm:py-4'
            } border border-white/10 shadow-2xl`}>
              
              {/* Mute Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMuted(!isMuted);
                }}
                className={`p-2.5 sm:p-3 rounded-2xl transition-all duration-300 transform active:scale-95 ${
                  orientation === 'landscape' ? 'p-2' : ''
                } ${
                  isMuted 
                    ? 'bg-red-500 shadow-lg shadow-red-500/30' 
                    : 'bg-white/20 backdrop-blur-sm'
                } text-white`}
                title={isMuted ? 'Unmute' : 'Mute'}
                style={{ minHeight: '44px', minWidth: '44px' }}
              >
                {isMuted ? <MicOff size={orientation === 'landscape' ? 14 : 18} /> : <Mic size={orientation === 'landscape' ? 14 : 18} />}
              </button>
              
              {/* Video Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsVideoOn(!isVideoOn);
                }}
                className={`p-2.5 sm:p-3 rounded-2xl transition-all duration-300 transform active:scale-95 ${
                  orientation === 'landscape' ? 'p-2' : ''
                } ${
                  !isVideoOn 
                    ? 'bg-red-500 shadow-lg shadow-red-500/30' 
                    : 'bg-white/20 backdrop-blur-sm'
                } text-white`}
                title={isVideoOn ? 'Turn off camera' : 'Turn on camera'}
                style={{ minHeight: '44px', minWidth: '44px' }}
              >
                {isVideoOn ? <Video size={orientation === 'landscape' ? 14 : 18} /> : <VideoOff size={orientation === 'landscape' ? 14 : 18} />}
              </button>

              {/* Speaker Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsSpeakerOn(!isSpeakerOn);
                }}
                className={`p-2.5 sm:p-3 rounded-2xl transition-all duration-300 transform active:scale-95 ${
                  orientation === 'landscape' ? 'p-2' : ''
                } ${
                  isSpeakerOn 
                    ? 'bg-white/20 backdrop-blur-sm' 
                    : 'bg-gray-600'
                } text-white`}
                title={isSpeakerOn ? 'Mute speaker' : 'Unmute speaker'}
                style={{ minHeight: '44px', minWidth: '44px' }}
              >
                {isSpeakerOn ? <Volume2 size={orientation === 'landscape' ? 14 : 18} /> : <VolumeX size={orientation === 'landscape' ? 14 : 18} />}
              </button>

              {/* Flip Camera (Mobile) */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  console.log('Flip camera');
                }}
                className={`p-2.5 sm:p-3 rounded-2xl bg-white/20 backdrop-blur-sm text-white transition-all duration-300 transform active:scale-95 ${
                  orientation === 'landscape' ? 'p-2' : ''
                }`}
                title="Flip camera"
                style={{ minHeight: '44px', minWidth: '44px' }}
              >
                <RotateCcw size={orientation === 'landscape' ? 14 : 18} />
              </button>

              {/* End Call Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleEndCall();
                }}
                className={`p-2.5 sm:p-3 rounded-2xl bg-red-500 text-white transition-all duration-300 transform active:scale-95 shadow-lg shadow-red-500/30 ${
                  orientation === 'landscape' ? 'p-2' : ''
                }`}
                title="End call"
                style={{ minHeight: '44px', minWidth: '44px' }}
              >
                <PhoneOff size={orientation === 'landscape' ? 14 : 18} />
              </button>
            </div>

            {/* Desktop Control Layout */}
            <div className="hidden md:flex items-center space-x-4 bg-black/50 backdrop-blur-md rounded-3xl px-8 py-4 border border-white/10 shadow-2xl">
              {/* Desktop controls */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMuted(!isMuted);
                }}
                className={`p-4 rounded-2xl transition-all duration-300 transform hover:scale-110 ${
                  isMuted 
                    ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/30' 
                    : 'bg-white/20 hover:bg-white/30 backdrop-blur-sm'
                } text-white`}
              >
                {isMuted ? <MicOff size={22} /> : <Mic size={22} />}
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsVideoOn(!isVideoOn);
                }}
                className={`p-4 rounded-2xl transition-all duration-300 transform hover:scale-110 ${
                  !isVideoOn 
                    ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/30' 
                    : 'bg-white/20 hover:bg-white/30 backdrop-blur-sm'
                } text-white`}
              >
                {isVideoOn ? <Video size={22} /> : <VideoOff size={22} />}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsSpeakerOn(!isSpeakerOn);
                }}
                className={`p-4 rounded-2xl transition-all duration-300 transform hover:scale-110 ${
                  isSpeakerOn 
                    ? 'bg-white/20 hover:bg-white/30 backdrop-blur-sm' 
                    : 'bg-gray-600 hover:bg-gray-500'
                } text-white`}
              >
                {isSpeakerOn ? <Volume2 size={22} /> : <VolumeX size={22} />}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsRecording(!isRecording);
                }}
                className={`p-4 rounded-2xl transition-all duration-300 transform hover:scale-110 ${
                  isRecording 
                    ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/30 animate-pulse' 
                    : 'bg-white/20 hover:bg-white/30 backdrop-blur-sm'
                } text-white`}
              >
                <Circle size={22} className={isRecording ? 'fill-current' : ''} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleEndCall();
                }}
                className="p-4 rounded-2xl bg-red-500 hover:bg-red-600 text-white transition-all duration-300 transform hover:scale-110 shadow-lg shadow-red-500/30"
              >
                <PhoneOff size={22} />
              </button>
            </div>
          </div>
        </div>

        {/* Call ended overlay */}
        {callStatus === 'ended' && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center animate-fade-in z-20">
            <div className="text-center px-4">
              <PhoneOff size={48} className="sm:w-16 sm:h-16 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2">Call ended</h3>
              <p className="text-gray-400 text-sm sm:text-base">Thanks for using ChatApp</p>
            </div>
          </div>
        )}
      </div>

      {/* CSS Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          
          @keyframes slide-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          @keyframes scale-pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
          
          @keyframes pulse-slow {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
          }
          
          .animate-fade-in {
            animation: fade-in 0.5s ease-out;
          }
          
          .animate-slide-up {
            animation: slide-up 0.6s ease-out;
          }
          
          .animate-scale-pulse {
            animation: scale-pulse 2s ease-in-out infinite;
          }
          
          .animate-pulse-slow {
            animation: pulse-slow 2s ease-in-out infinite;
          }

          /* Prevent text selection and zoom on mobile */
          .touch-none {
            touch-action: none;
            -webkit-touch-callout: none;
            -webkit-user-select: none;
            user-select: none;
          }
          
          .select-none {
            -webkit-user-select: none;
            user-select: none;
          }

          /* Mobile-specific optimizations */
          @media (max-width: 767px) {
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
            
            /* Prevent zoom and unwanted interactions */
            * {
              -webkit-text-size-adjust: 100%;
              -moz-text-size-adjust: 100%;
              -ms-text-size-adjust: 100%;
              -webkit-touch-callout: none;
              -webkit-user-select: none;
              user-select: none;
            }
            
            /* Custom grid for mobile controls */
            .grid-cols-5 {
              grid-template-columns: repeat(5, 1fr);
            }
            
            /* Improve button spacing */
            .gap-2 > * + * {
              margin-left: 0.5rem;
            }
            
            .gap-3 > * + * {
              margin-left: 0.75rem;
            }
          }
          
          /* Landscape mobile optimizations */
          @media (max-width: 767px) and (orientation: landscape) {
            /* Adjust spacing for landscape */
            .py-2 {
              padding-top: 0.25rem;
              padding-bottom: 0.25rem;
            }
            
            /* Smaller controls in landscape */
            .p-2 {
              padding: 0.375rem;
            }
            
            /* Compact text sizes */
            .text-xs {
              font-size: 0.65rem;
            }
          }
          
          /* iOS specific fixes */
          @supports (-webkit-appearance: none) {
            /* Fix iOS safari viewport issues */
            .fixed.inset-0 {
              position: fixed;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              width: 100vw;
              height: 100vh;
              height: -webkit-fill-available;
            }
            
            /* Prevent iOS bounce scroll */
            body {
              -webkit-overflow-scrolling: touch;
              overscroll-behavior: none;
            }
          }
          
          /* Accessibility improvements */
          @media (prefers-reduced-motion: reduce) {
            .animate-fade-in,
            .animate-slide-up,
            .animate-scale-pulse,
            .animate-pulse-slow,
            .animate-pulse,
            .animate-ping,
            .animate-bounce {
              animation: none;
            }
            
            .transition-all,
            .transition-transform {
              transition: none;
            }
          }
          
          /* High contrast mode support */
          @media (prefers-contrast: high) {
            .shadow-lg,
            .shadow-2xl {
              box-shadow: 0 0 0 2px currentColor;
            }
            
            .border {
              border-width: 2px;
            }
            
            .bg-black\\/50 {
              background-color: rgba(0, 0, 0, 0.8);
            }
          }
          
          /* Portrait orientation specific */
          @media (orientation: portrait) {
            .grid-cols-5 {
              grid-template-columns: repeat(5, minmax(0, 1fr));
              gap: 0.75rem;
            }
          }
          
          /* Landscape orientation specific */
          @media (orientation: landscape) {
            .flex.items-center.space-x-2 > * + * {
              margin-left: 0.5rem;
            }
            
            .rounded-full {
              border-radius: 9999px;
            }
          }
        `
      }} />
    </div>
  );
};