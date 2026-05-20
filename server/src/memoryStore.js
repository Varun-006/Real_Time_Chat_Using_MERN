// Shared in-memory message store (used when MongoDB is unavailable)
const memoryMessages = [];
const MAX_MEMORY = 100;

const addMemoryMessage = (msg) => {
  memoryMessages.push(msg);
  if (memoryMessages.length > MAX_MEMORY) memoryMessages.shift();
};

const getMemoryMessages = () => memoryMessages;

module.exports = { addMemoryMessage, getMemoryMessages };
