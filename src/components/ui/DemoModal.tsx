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
    } else {
      setDemoStarted(false);
      setVisibleMessages([]);
      setCurrentMessageIndex(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      background: 'rgba(5, 6, 8, 0.8)',
      backdropFilter: 'blur(12px)',
      animation: 'fadeIn 0.3s ease-out forwards',
    }}>
      {/* Modal Container */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: '800px',
        height: '80vh',
        maxHeight: '700px',
        background: '#0B0E13',
        borderRadius: '24px',
        border: '1px solid rgba(255, 122, 0, 0.2)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 40px rgba(255, 122, 0, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        animation: 'fadeUp 0.4s ease-out forwards',
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(28, 32, 39, 0.5)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: 36, height: 36,
              background: 'linear-gradient(135deg, #FF7A00, #E66000)',
              borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 15px rgba(255,122,0,0.4)',
            }}>
              <Zap size={20} color="#fff" fill="#fff" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontFamily: "'Sora', sans-serif", fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>STRIVENT AI Insight Generator</h3>
              <span style={{ fontSize: '0.8rem', color: '#4CAF50', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4CAF50', boxShadow: '0 0 8px #4CAF50' }}></span> Online
              </span>
            </div>
          </div>
          <button 
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: 'none',
              width: 36, height: 36,
              borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#A3AAB4',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#A3AAB4'; }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Chat Area */}
        <div style={{
          flex: 1,
          padding: '30px 24px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }} className="custom-scrollbar">
          {visibleMessages.length === 0 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#A3AAB4', fontSize: '0.9rem' }}>
              Initializing secure connection to STRIVENT servers...
            </div>
          )}

          {visibleMessages.map((msg, idx) => (
            <div key={idx} style={{
              display: 'flex',
              gap: '16px',
              alignItems: 'flex-start',
              flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
              animation: 'fadeIn 0.3s ease-out forwards',
            }}>
              <div style={{
                width: 40, height: 40, flexShrink: 0,
                borderRadius: '12px',
                background: msg.role === 'user' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 122, 0, 0.15)',
                border: msg.role === 'user' ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(255, 122, 0, 0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: msg.role === 'user' ? '#A3AAB4' : '#FF7A00',
              }}>
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>

              <div style={{
                background: msg.role === 'user' ? 'rgba(255, 255, 255, 0.05)' : 'linear-gradient(135deg, rgba(28, 32, 39, 0.8), rgba(28, 32, 39, 0.6))',
                border: msg.role === 'user' ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(255, 122, 0, 0.1)',
                padding: '16px 20px',
                borderRadius: msg.role === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                color: '#E6EDF3',
                fontSize: '0.95rem',
                lineHeight: 1.6,
                maxWidth: '80%',
                boxShadow: msg.role === 'user' ? 'none' : '0 10px 30px rgba(0,0,0,0.2)',
              }}>
                {msg.isTyping ? (
                  <div style={{ display: 'flex', gap: '4px', alignItems: 'center', height: '20px' }}>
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
        <div style={{
          padding: '20px 24px',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          background: 'rgba(28, 32, 39, 0.5)',
          display: 'flex',
          gap: '12px',
          alignItems: 'center'
        }}>
          <div style={{
            flex: 1,
            background: 'rgba(5, 6, 8, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            padding: '14px 20px',
            color: inputValue ? '#fff' : '#A3AAB4',
            fontSize: '0.95rem',
            display: 'flex',
            alignItems: 'center',
            fontFamily: "'Inter', sans-serif",
            minHeight: '24px'
          }}>
            {inputValue || (demoStarted && currentMessageIndex === 0 && !isTyping ? "Connecting..." : "Type your athletic query...")}
            {isTyping && <span className="input-cursor">|</span>}
          </div>
          <button style={{
            background: 'linear-gradient(135deg, #FF7A00, #E66000)',
            border: 'none',
            borderRadius: '16px',
            width: 52, height: 52,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'not-allowed',
            opacity: 0.7,
            color: '#fff',
            boxShadow: '0 0 15px rgba(255,122,0,0.3)',
            transform: isTyping && inputValue.length > 0 ? 'scale(1.05)' : 'scale(1)',
            transition: 'all 0.2s ease',
          }}>
            <Send size={20} />
          </button>
        </div>
      </div>

      <style>{`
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
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 122, 0, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 122, 0, 0.4);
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
      `}</style>
    </div>,
    document.body
  );
}
