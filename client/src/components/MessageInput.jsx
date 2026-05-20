import { useState, useRef, useCallback } from 'react';

const TYPING_DEBOUNCE = 1500; // ms

const MessageInput = ({ onSend, onTyping, onStopTyping, disabled }) => {
  const [text, setText] = useState('');
  const typingTimeoutRef = useRef(null);
  const isTypingRef = useRef(false);
  const textareaRef = useRef(null);

  const handleChange = (e) => {
    setText(e.target.value);

    // Typing indicator logic
    if (!isTypingRef.current) {
      isTypingRef.current = true;
      onTyping?.();
    }
    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      isTypingRef.current = false;
      onStopTyping?.();
    }, TYPING_DEBOUNCE);

    // Auto-resize textarea
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
    }
  };

  const handleSend = useCallback(() => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText('');
    clearTimeout(typingTimeoutRef.current);
    isTypingRef.current = false;
    onStopTyping?.();
    // Reset height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  }, [text, disabled, onSend, onStopTyping]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="message-input-area">
      <textarea
        id="message-input"
        ref={textareaRef}
        className="message-textarea"
        placeholder="Type a message… (Enter to send, Shift+Enter for newline)"
        value={text}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        rows={1}
      />
      <button
        id="send-message-btn"
        className="send-btn"
        onClick={handleSend}
        disabled={!text.trim() || disabled}
        title="Send message"
        aria-label="Send message"
      >
        ➤
      </button>
    </div>
  );
};

export default MessageInput;
