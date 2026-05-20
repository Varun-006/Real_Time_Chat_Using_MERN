import { useEffect, useRef } from 'react';
import { useSocket } from '../hooks/useSocket';
import Sidebar from './Sidebar';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';

const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:5000';

const ChatWindow = ({ username }) => {
  const {
    isConnected,
    onlineCount,
    typingUsers,
    messages,
    sendMessage,
    emitTyping,
    emitStopTyping,
    prependHistory,
  } = useSocket(username);

  const messagesEndRef = useRef(null);
  const hasFetchedRef = useRef(false);

  // Fetch message history once on mount
  useEffect(() => {
    if (hasFetchedRef.current) return;
    hasFetchedRef.current = true;

    fetch(`${SERVER_URL}/api/messages?limit=50`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) prependHistory(data);
      })
      .catch((err) => console.error('Failed to load history:', err));
  }, [prependHistory]);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingUsers]);

  const typingLabel = () => {
    if (typingUsers.length === 0) return null;
    if (typingUsers.length === 1) return `${typingUsers[0]} is typing`;
    if (typingUsers.length === 2)
      return `${typingUsers[0]} and ${typingUsers[1]} are typing`;
    return `${typingUsers.length} people are typing`;
  };

  return (
    <div className="chat-layout">
      <Sidebar
        username={username}
        onlineCount={onlineCount}
        typingUsers={typingUsers}
      />

      <div className="chat-window">
        {/* Header */}
        <header className="chat-header">
          <div style={{ fontSize: 22 }}>🌐</div>
          <div className="chat-header-info">
            <div className="chat-header-title"># global</div>
            <div className="chat-header-subtitle">
              {isConnected ? 'Connected' : 'Connecting…'}
            </div>
          </div>
          <div className="chat-header-badge">
            {onlineCount} online
          </div>
        </header>

        {/* Messages */}
        <div className="messages-area" id="messages-area">
          {messages.length === 0 ? (
            <div className="messages-empty">
              <div className="messages-empty-icon">💬</div>
              <p className="messages-empty-text">
                No messages yet — say something!
              </p>
            </div>
          ) : (
            messages.map((msg, i) => (
              <MessageBubble
                key={msg._id ?? `sys-${i}`}
                message={msg}
                currentUser={username}
              />
            ))
          )}

          {/* Typing indicator */}
          <div className="typing-indicator">
            {typingLabel() && (
              <>
                <div className="typing-dots">
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                </div>
                <span className="typing-text">{typingLabel()}…</span>
              </>
            )}
          </div>

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <MessageInput
          onSend={sendMessage}
          onTyping={emitTyping}
          onStopTyping={emitStopTyping}
          disabled={!isConnected}
        />
      </div>
    </div>
  );
};

export default ChatWindow;
