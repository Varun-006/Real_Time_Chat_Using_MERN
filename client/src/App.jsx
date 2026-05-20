import { useState, useEffect } from 'react';
import UsernameModal from './components/UsernameModal';
import ChatWindow from './components/ChatWindow';

const SESSION_KEY = 'chatx_username';

function App() {
  const [username, setUsername] = useState(() => {
    return sessionStorage.getItem(SESSION_KEY) || '';
  });

  const handleJoin = (name) => {
    sessionStorage.setItem(SESSION_KEY, name);
    setUsername(name);
  };

  return (
    <>
      {username ? (
        <ChatWindow username={username} />
      ) : (
        <UsernameModal onJoin={handleJoin} />
      )}
    </>
  );
}

export default App;
