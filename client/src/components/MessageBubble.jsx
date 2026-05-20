const formatTime = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000);

  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return date.toLocaleDateString();
};

const getInitials = (name = '') => name.slice(0, 2).toUpperCase();

const MessageBubble = ({ message, currentUser }) => {
  // System message (join/leave)
  if (message._type === 'system') {
    return (
      <div className="message-row system">
        <span className="system-message">{message.text}</span>
      </div>
    );
  }

  const isOwn = message.username === currentUser;

  return (
    <div className={`message-row${isOwn ? ' own' : ''}`}>
      <div className="msg-avatar">{getInitials(message.username)}</div>
      <div className="msg-content">
        {!isOwn && <span className="msg-username">{message.username}</span>}
        <div className="msg-bubble">{message.text}</div>
        <span className="msg-time">{formatTime(message.createdAt)}</span>
      </div>
    </div>
  );
};

export default MessageBubble;
