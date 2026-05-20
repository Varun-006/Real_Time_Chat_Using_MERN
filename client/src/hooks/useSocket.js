import { useEffect, useRef, useState, useCallback } from 'react';
import { io } from 'socket.io-client';

const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:5000';

export const useSocket = (username) => {
  const socketRef = useRef(null);
  const [isConnected, setIsConnected] = useState(false);
  const [onlineCount, setOnlineCount] = useState(0);
  const [typingUsers, setTypingUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [systemMessages, setSystemMessages] = useState([]);

  useEffect(() => {
    if (!username) return;

    const socket = io(SERVER_URL, {
      transports: ['websocket'],
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
      socket.emit('join', username);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    socket.on('online_count', (count) => {
      setOnlineCount(count);
    });

    socket.on('message', (msg) => {
      setMessages((prev) => [...prev, { ...msg, _type: 'chat' }]);
    });

    socket.on('system_message', (msg) => {
      const sysMsg = { ...msg, _id: Date.now() + Math.random(), _type: 'system' };
      setMessages((prev) => [...prev, sysMsg]);
    });

    socket.on('typing', (name) => {
      setTypingUsers((prev) => (prev.includes(name) ? prev : [...prev, name]));
    });

    socket.on('stop_typing', (name) => {
      setTypingUsers((prev) => prev.filter((u) => u !== name));
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [username]);

  const sendMessage = useCallback((text) => {
    if (socketRef.current && text.trim()) {
      socketRef.current.emit('message', { username, text });
    }
  }, [username]);

  const emitTyping = useCallback(() => {
    socketRef.current?.emit('typing', username);
  }, [username]);

  const emitStopTyping = useCallback(() => {
    socketRef.current?.emit('stop_typing', username);
  }, [username]);

  const prependHistory = useCallback((history) => {
    setMessages(history.map((m) => ({ ...m, _type: 'chat' })));
  }, []);

  return {
    isConnected,
    onlineCount,
    typingUsers,
    messages,
    sendMessage,
    emitTyping,
    emitStopTyping,
    prependHistory,
  };
};
