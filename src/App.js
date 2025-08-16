import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import { getInitialData, saveData } from './utils/dataUtils';

function App() {
  const [conversations, setConversations] = useState([]);
  const [currentConversationId, setCurrentConversationId] = useState(null);

  useEffect(() => {
    // Load initial data from localStorage or use default data
    const initialData = getInitialData();
    setConversations(initialData.conversations);
    setCurrentConversationId(initialData.conversations[0]?.id || null);
  }, []);

  const addMessage = (conversationId, message) => {
    setConversations(prev => {
      const updated = prev.map(conv => 
        conv.id === conversationId 
          ? { ...conv, messages: [...conv.messages, message] }
          : conv
      );
      saveData({ conversations: updated });
      return updated;
    });
  };

  const addConversation = (name) => {
    const newConversation = {
      id: Date.now().toString(),
      name,
      messages: []
    };
    setConversations(prev => {
      const updated = [...prev, newConversation];
      saveData({ conversations: updated });
      return updated;
    });
    setCurrentConversationId(newConversation.id);
  };

  const currentConversation = conversations.find(conv => conv.id === currentConversationId);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar 
        conversations={conversations}
        currentConversationId={currentConversationId}
        onConversationSelect={setCurrentConversationId}
        onAddConversation={addConversation}
      />
      <ChatWindow 
        conversation={currentConversation}
        onSendMessage={(message) => addMessage(currentConversationId, message)}
      />
    </div>
  );
}

export default App;
