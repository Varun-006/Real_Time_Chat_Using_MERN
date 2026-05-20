import { useState } from 'react';

const UsernameModal = ({ onJoin }) => {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      setError('Please enter a username');
      return;
    }
    if (trimmed.length < 2) {
      setError('Username must be at least 2 characters');
      return;
    }
    if (trimmed.length > 20) {
      setError('Username must be 20 characters or less');
      return;
    }
    setError('');
    onJoin(trimmed);
  };

  return (
    <div className="modal-overlay">
      {/* Animated background orbs */}
      <div className="modal-bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <div className="modal-card">
        {/* Logo */}
        <div className="modal-logo">
          <div className="modal-logo-icon">💬</div>
          <span className="modal-logo-text">ChatX</span>
        </div>

        <h1 className="modal-headline">Welcome to the chat</h1>
        <p className="modal-subtext">
          Pick a username to join the global room instantly — no sign-up needed.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <label className="modal-label" htmlFor="username-input">
            Your username
          </label>
          <input
            id="username-input"
            type="text"
            className={`modal-input${error ? ' error' : ''}`}
            placeholder="e.g. cosmic_dev"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (error) setError('');
            }}
            autoFocus
            autoComplete="off"
            maxLength={20}
          />
          {error && <p className="modal-error">⚠ {error}</p>}

          <button
            id="join-chat-btn"
            type="submit"
            className="modal-btn"
            disabled={!value.trim()}
          >
            Join Chat →
          </button>
        </form>
      </div>
    </div>
  );
};

export default UsernameModal;
