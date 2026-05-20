const Sidebar = ({ username, onlineCount, typingUsers }) => {
  const initials = username ? username.slice(0, 2).toUpperCase() : '??';

  const typingText = () => {
    if (typingUsers.length === 0) return null;
    if (typingUsers.length === 1) return `${typingUsers[0]} is typing`;
    if (typingUsers.length === 2) return `${typingUsers[0]} and ${typingUsers[1]} are typing`;
    return `${typingUsers.length} people are typing`;
  };

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">💬</div>
        <span className="sidebar-logo-text">ChatX</span>
      </div>

      <div className="sidebar-divider" />

      {/* Online count */}
      <div>
        <p className="sidebar-section-label">Status</p>
        <div className="sidebar-online-card">
          <div className="online-dot" />
          <div>
            <div className="online-count">{onlineCount} online</div>
            <div className="online-label">
              {typingText() ? (
                <span style={{ color: 'var(--accent-light)', fontStyle: 'italic' }}>
                  {typingText()}…
                </span>
              ) : (
                'No one is typing'
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="sidebar-divider" />

      {/* Room */}
      <div>
        <p className="sidebar-section-label">Room</p>
        <div className="sidebar-room-card">
          <span className="room-icon">🌐</span>
          <div>
            <div className="room-name"># global</div>
            <div className="room-members">{onlineCount} member{onlineCount !== 1 ? 's' : ''}</div>
          </div>
        </div>
      </div>

      {/* Current user */}
      <div className="sidebar-user-section">
        <p className="sidebar-section-label">You</p>
        <div className="sidebar-user-card">
          <div className="user-avatar">{initials}</div>
          <div style={{ overflow: 'hidden' }}>
            <div className="user-name">{username}</div>
            <div className="user-status">
              <span style={{ fontSize: 8 }}>●</span> Active
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
