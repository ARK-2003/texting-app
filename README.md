# React Chat App

A modern React chat application with multiple conversations, built with JavaScript and styled with Tailwind CSS.

## Features

- **Multiple Conversations**: Switch between different chat conversations
- **Persistent Storage**: Messages are saved in localStorage and persist after page refresh
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Real-time Chat**: Send and receive messages with proper timestamps
- **Sample Data**: Pre-loaded conversations with dummy users to demonstrate functionality

## Sample Conversations

The app comes with three pre-loaded conversations:
- **Alice Johnson** - Project discussion
- **Bob Smith** - Lunch plans
- **Carol Davis** - Meeting notes

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download the project files
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

1. Start the development server:
   ```bash
   npm start
   ```

2. Open your browser and navigate to `http://localhost:3000`

3. The app will automatically open in your default browser

## Usage

- **View Conversations**: Use the sidebar to see all your conversations
- **Switch Chats**: Click on any conversation in the sidebar to switch to it
- **Send Messages**: Type in the input field and press Enter or click the send button
- **Add New Chats**: Click the "+ New Chat" button to create a new conversation
- **Persistent Data**: All messages are automatically saved to localStorage

## Project Structure

```
src/
├── components/
│   ├── Sidebar.js          # Conversation list and management
│   ├── ChatWindow.js       # Main chat display area
│   └── MessageInput.js     # Message input and send functionality
├── utils/
│   └── dataUtils.js        # localStorage operations and sample data
├── App.js                  # Main app component
├── index.js                # App entry point
└── index.css               # Tailwind CSS and custom styles
```

## Technologies Used

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript** - ES6+ features
- **localStorage** - Client-side data persistence

## Customization

- **Add New Users**: Modify the `getSampleData()` function in `dataUtils.js`
- **Styling**: Customize colors and layout using Tailwind classes
- **Features**: Extend the app with additional functionality like user avatars, typing indicators, etc.

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is open source and available under the MIT License.
