import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Send, Bot, User, Zap, Activity, ShieldAlert } from 'lucide-react';

const MESSAGES = [
  {
    role: 'user',
    text: "Can you run a performance summary and injury risk analysis for Marcus today?",
    delay: 500,
  },
  {
    role: 'bot',
    text: "Analyzing live biometrics and historic load...",
    isTyping: true,
    delay: 1500,
  },
  {
    role: 'bot',
    text: (
      <>
        <div><strong>Marcus - Daily Readiness Report:</strong></div>
        <div style={{ marginTop: '8px', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <Activity size={16} color="#FF7A00" />
          <span>Recovery Score: <strong style={{ color: '#FF9A2A' }}>64%</strong> (Down 12% from baseline)</span>
        </div>
        <div style={{ marginTop: '8px', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <ShieldAlert size={16} color="#ef4444" />
          <span>Injury Risk: <strong>High (Right Hamstring)</strong></span>
        </div>
        <div style={{ marginTop: '12px', background: 'rgba(239, 68, 68, 0.1)', padding: '10px', borderRadius: '8px', borderLeft: '2px solid #ef4444' }}>
          <strong>Recommendation:</strong> Switch to Zone 1 active recovery today. Avoid high-speed sprinting. Physiotherapy session recommended.
        </div>
      </>
    ),
    delay: 3500,
  },
  {
    role: 'user',
    text: "What nutrition macros should he hit to accelerate this recovery?",
    delay: 5500,
  },
  {
    role: 'bot',
    text: (
      <>
        Based on yesterday's high exertion and current glycogen depletion:
        <ul style={{ paddingLeft: '20px', marginTop: '10px', marginBottom: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <li><strong>Protein:</strong> 180g (Focus on fast-absorbing post-workout)</li>
          <li><strong>Carbohydrates:</strong> 350g (Critical for muscle repair)</li>
          <li><strong>Hydration:</strong> +1.5L above baseline with added electrolytes.</li>
        </ul>
        <em>I have synced these macros to his meal-prep dashboard.</em>
      </>
    ),
    delay: 7500,
  }
];

interface DemoMessage {
  role: string;
  text: string | React.ReactNode;
  isTyping?: boolean;
}

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [visibleMessages, setVisibleMessages] = useState<DemoMessage[]>([]);
  const [demoStarted, setDemoStarted] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  // Process the animation sequence
  useEffect(() => {
    if (!isOpen || !demoStarted || currentMessageIndex >= MESSAGES.length) return;

    let timeoutId;
    const currentMsg = MESSAGES[currentMessageIndex];

    if (currentMsg.role === 'user') {
      // Simulate typing for user messages
      setIsTyping(true);
      setInputValue("");
      
      const text = currentMsg.text as string;
      let charIndex = 0;
      const typeSpeed = 50; // ms per character
      const typeInterval = setInterval(() => {
        if (charIndex < text.length) {
          setInputValue(text.slice(0, charIndex + 1));
          charIndex++;
        } else {
          clearInterval(typeInterval);
          // Small pause after typing finishes before "sending"
          timeoutId = setTimeout(() => {
            setIsTyping(false);
            setInputValue("");
            setVisibleMessages(prev => {
              const filtered = prev.filter(m => !m.isTyping);
              return [...filtered, currentMsg];
            });
            setCurrentMessageIndex(i => i + 1);
          }, 600);
        }
      }, typeSpeed);

      return () => {
        clearInterval(typeInterval);
        clearTimeout(timeoutId);
      };
    } else {
      // Handle bot messages (simulating processing delay)
      let typingTimeoutId;
      
      // Delay before the bot *starts* typing
      timeoutId = setTimeout(() => {
        
        // Let it "type" for a bit before showing the actual message
        const processingTime = currentMsg.isTyping ? 1500 : 500;
        
        if (currentMsg.isTyping) {
            setVisibleMessages(prev => [...prev, { role: 'bot', isTyping: true, text: '' }]);
        }

        typingTimeoutId = setTimeout(() => {
          setVisibleMessages(prev => {
            const filtered = prev.filter(m => !m.isTyping);
            return [...filtered, currentMsg];
          });
          setCurrentMessageIndex(i => i + 1);
        }, processingTime);
        
      }, 500); // Base reaction delay

      return () => {
        clearTimeout(timeoutId);
        clearTimeout(typingTimeoutId);
      };
    }
  }, [isOpen, demoStarted, currentMessageIndex]);

  // Handle Init/Cleanup
  useEffect(() => {
    if (isOpen) {
      setDemoStarted(true);
      setVisibleMessages([]);
      setCurrentMessageIndex(0);
      setInputValue("");
      setIsTyping(false);

      // Hide Tawk.to chat widget on small devices when modal opens
      if (window.innerWidth <= 1024 && (window as any).Tawk_API?.hideWidget) {
        (window as any).Tawk_API.hideWidget();
      }
    } else {
      setDemoStarted(false);
      setVisibleMessages([]);
      setCurrentMessageIndex(0);

      // Show Tawk.to chat widget when modal closes
      if ((window as any).Tawk_API?.showWidget) {
        (window as any).Tawk_API.showWidget();
      }
    }

    return () => {
      // Ensure widget is shown if component unmounts while open
      if ((window as any).Tawk_API?.showWidget) {
        (window as any).Tawk_API.showWidget();
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div className="modal-wrapper">
      {/* Modal Container */}
      <div className="modal-container">
        {/* Header */}
        <div className="header">
          <div className="header-brand">
            <div className="avatar-container header-avatar">
              <Zap size={20} color="#fff" fill="#fff" />
            </div>
            <div className="header-info">
              <h3 className="header-title">STRIVENT AI Insight Generator</h3>
              <span className="header-status">
                <span className="status-dot"></span> Online
              </span>
            </div>
          </div>
          <button onClick={onClose} className="close-button">
            <X size={20} />
          </button>
        </div>

        {/* Chat Area */}
        <div className="chat-area custom-scrollbar">
          {visibleMessages.length === 0 && (
            <div className="initializing-text">
              Initializing secure connection to STRIVENT servers...
            </div>
          )}

          {visibleMessages.map((msg, idx) => (
            <div key={idx} className={`message-wrapper ${msg.role === 'user' ? 'user-message' : 'bot-message'}`}>
              <div className="avatar-container message-avatar">
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>

              <div className="message-bubble">
                {msg.isTyping ? (
                  <div className="typing-indicator">
                    <span className="dot-typing" style={{ animationDelay: '0s' }}>.</span>
                    <span className="dot-typing" style={{ animationDelay: '0.2s' }}>.</span>
                    <span className="dot-typing" style={{ animationDelay: '0.4s' }}>.</span>
                  </div>
                ) : (
                  msg.text
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="input-area">
          <div className="input-field-container">
            <span className="input-placeholder-text">
              {inputValue || (demoStarted && currentMessageIndex === 0 && !isTyping ? "Connecting..." : "Type your athletic query...")}
            </span>
            {isTyping && <span className="input-cursor">|</span>}
          </div>
          <button className="send-button">
            <Send size={20} />
          </button>
        </div>
      </div>

      <style>{`
        .modal-wrapper {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(5, 6, 8, 0.85);
          backdrop-filter: blur(12px);
          animation: fadeIn 0.3s ease-out forwards;
        }

        .modal-container {
          position: relative;
          width: 100%;
          maxWidth: 800px;
          height: 80vh;
          max-height: 700px;
          background: #0B0E13;
          border-radius: 24px;
          border: 1px solid rgba(255, 122, 0, 0.2);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 40px rgba(255, 122, 0, 0.1);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: fadeUp 0.4s ease-out forwards;
        }

        .header {
          padding: 20px 24px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(28, 32, 39, 0.5);
          flex-shrink: 0;
        }

        .header-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .header-avatar {
          width: 36px;
          height: 36px;
          background: linear-gradient(135deg, #FF7A00, #E66000);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 15px rgba(255,122,0,0.4);
          flex-shrink: 0;
        }

        .header-info {
          min-width: 0;
        }

        .header-title {
          margin: 0;
          font-family: 'Sora', sans-serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: #fff;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .header-status {
          font-size: 0.8rem;
          color: #4CAF50;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #4CAF50;
          box-shadow: 0 0 8px #4CAF50;
        }

        .close-button {
          background: rgba(255,255,255,0.05);
          border: none;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #A3AAB4;
          cursor: pointer;
          transition: all 0.2s;
          flex-shrink: 0;
        }

        .close-button:hover {
          background: rgba(255,255,255,0.1);
          color: #fff;
        }

        .chat-area {
          flex: 1;
          padding: 30px 24px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 24px;
          min-height: 0;
          overscroll-behavior: contain;
        }

        .initializing-text {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100%;
          color: #A3AAB4;
          font-size: 0.9rem;
        }

        .message-wrapper {
          display: flex;
          gap: 16px;
          align-items: flex-start;
          animation: fadeIn 0.3s ease-out forwards;
        }

        .user-message {
          flex-direction: row-reverse;
        }

        .message-avatar {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .user-message .message-avatar {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #A3AAB4;
        }

        .bot-message .message-avatar {
          background: rgba(255, 122, 0, 0.15);
          border: 1px solid rgba(255, 122, 0, 0.3);
          color: #FF7A00;
        }

        .message-bubble {
          padding: 16px 20px;
          color: #E6EDF3;
          font-size: 0.95rem;
          line-height: 1.6;
          max-width: 80%;
        }

        .user-message .message-bubble {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px 20px 4px 20px;
          box-shadow: none;
        }

        .bot-message .message-bubble {
          background: linear-gradient(135deg, rgba(28, 32, 39, 0.8), rgba(28, 32, 39, 0.6));
          border: 1px solid rgba(255, 122, 0, 0.1);
          border-radius: 20px 20px 20px 4px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .typing-indicator {
          display: flex;
          gap: 4px;
          align-items: center;
          height: 20px;
        }

        .dot-typing {
          display: inline-block;
          font-size: 24px;
          line-height: 10px;
          animation: dotBounce 1.4s infinite ease-in-out both;
        }

        @keyframes dotBounce {
          0%, 80%, 100% { transform: scale(0); opacity: 0; }
          40% { transform: scale(1); opacity: 1; text-shadow: 0 0 10px #FF7A00; }
        }

        .input-area {
          padding: 20px 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          background: rgba(28, 32, 39, 0.5);
          display: flex;
          gap: 12px;
          align-items: center;
          flex-shrink: 0;
        }

        .input-field-container {
          flex: 1;
          background: rgba(5, 6, 8, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 14px 20px;
          color: #A3AAB4;
          font-size: 0.95rem;
          display: flex;
          align-items: center;
          font-family: 'Inter', sans-serif;
          min-height: 24px;
          min-width: 0;
        }

        .input-placeholder-text {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .input-cursor {
          display: inline-block;
          width: 2px;
          height: 18px;
          margin-left: 2px;
          animation: blink 1s step-end infinite;
          color: #FF7A00;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        .send-button {
          background: linear-gradient(135deg, #FF7A00, #E66000);
          border: none;
          border-radius: 16px;
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: not-allowed;
          opacity: 0.7;
          color: #fff;
          box-shadow: 0 0 15px rgba(255,122,0,0.3);
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 122, 0, 0.2);
          border-radius: 10px;
        }

        @media (max-width: 768px) {
          .modal-wrapper {
            padding: 12px;
          }
          .modal-container {
             max-width: 95%;
          }
        }

        @media (max-width: 640px) {
          .modal-wrapper {
            padding: 8px;
          }
          .modal-container {
            height: 94%;
            max-height: none;
            border-radius: 20px;
          }
          
          .chat-area {
            padding: 16px 14px;
            gap: 16px;
          }

          .message-bubble {
            max-width: 88%;
            padding: 12px 14px;
            font-size: 0.85rem;
          }

          .header-title {
            font-size: 0.9rem;
          }
          
          .header-status {
            font-size: 0.7rem;
          }
          
          .avatar-container {
            width: 32px !important;
            height: 32px !important;
          }
        }

        @media (max-width: 480px) {
          .modal-wrapper {
            padding: 0;
          }
          .modal-container {
            height: 100dvh;
            border-radius: 0;
            border: none;
          }
          
          .chat-area {
            padding: 14px 10px;
          }

          .input-area {
             padding: 12px 10px;
             gap: 8px;
          }
          
          .send-button {
            width: 44px;
            height: 44px;
          }

          .message-bubble {
            max-width: 85%;
            padding: 10px 12px;
          }
          
          .header {
             padding: 12px 16px;
          }
        }
      `}</style>
    </div>,
    document.body
  );
}
