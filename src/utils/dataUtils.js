const STORAGE_KEY = 'chatAppData';

// Sample data for initial conversations
const getSampleData = () => ({
  conversations: [
    {
      id: '1',
      name: 'Alice Johnson',
      messages: [
        { id: '1', text: 'Hey! How are you doing?', sender: 'other', timestamp: Date.now() - 3600000 },
        { id: '2', text: 'I\'m doing great! Just finished that project we talked about.', sender: 'me', timestamp: Date.now() - 3000000 },
        { id: '3', text: 'That\'s awesome! Can you show me what you built?', sender: 'other', timestamp: Date.now() - 2400000 },
        { id: '4', text: 'Sure! I\'ll send you the demo link.', sender: 'me', timestamp: Date.now() - 1800000 },
        { id: '5', text: 'Perfect! Looking forward to seeing it.', sender: 'other', timestamp: Date.now() - 1200000 }
      ]
    },
    {
      id: '2',
      name: 'Bob Smith',
      messages: [
        { id: '1', text: 'Are you free for lunch tomorrow?', sender: 'other', timestamp: Date.now() - 7200000 },
        { id: '2', text: 'Yes, that sounds great! What time?', sender: 'me', timestamp: Date.now() - 6000000 },
        { id: '3', text: 'How about 12:30 at the new Italian place?', sender: 'other', timestamp: Date.now() - 4800000 },
        { id: '4', text: 'Perfect! I\'ll see you there.', sender: 'me', timestamp: Date.now() - 3600000 }
      ]
    },
    {
      id: '3',
      name: 'Carol Davis',
      messages: [
        { id: '1', text: 'Did you get the meeting notes I sent?', sender: 'other', timestamp: Date.now() - 9000000 },
        { id: '2', text: 'Yes, I just reviewed them. Great work!', sender: 'me', timestamp: Date.now() - 8400000 },
        { id: '3', text: 'Thanks! Let me know if you need any clarification.', sender: 'other', timestamp: Date.now() - 7800000 }
      ]
    }
  ]
});

export const getInitialData = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    // Return sample data if nothing is stored
    return getSampleData();
  } catch (error) {
    console.error('Error loading data:', error);
    return getSampleData();
  }
};

export const saveData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data:', error);
  }
};

export const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInHours = (now - date) / (1000 * 60 * 60);
  
  if (diffInHours < 24) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } else if (diffInHours < 48) {
    return 'Yesterday';
  } else {
    return date.toLocaleDateString();
  }
};
