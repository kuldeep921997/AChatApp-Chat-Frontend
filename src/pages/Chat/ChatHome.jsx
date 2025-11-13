import { useEffect, useState } from 'react';
import io from 'socket.io-client';

const ChatHome = () => {
    const [socket, setSocket] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [isConnected, setIsConnected] = useState(false);

    // Replace the mock useEffect with this:
    useEffect(() => {
        const newSocket = io('http://localhost:5000');

        newSocket.on('connect', () => {
            console.log('Connected to server!', newSocket.id);
            setIsConnected(true);
            newSocket.emit('join_conversation', 'test_room');
        });

        newSocket.on('disconnect', () => {
            console.log('Disconnected from server');
            setIsConnected(false);
        });

        newSocket.on('receive_message', (data) => {
            setMessages(prev => [...prev, data]);
        });

        setSocket(newSocket);

        return () => newSocket.close();
    }, []);

    const sendMessage = () => {
        if (socket && newMessage.trim()) {
            socket.emit('send_message', {
                conversationId: 'test_room',
                sender: 'Test User',
                text: newMessage.trim()
            });
            setNewMessage(""); // Clear input after sending
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
            <h2>Chat Room</h2>

            <div style={{
                padding: '10px',
                marginBottom: '20px',
                backgroundColor: '#fff3cd',
                border: '1px solid #ffeaa7',
                borderRadius: '4px',
                color: '#856404'
            }}>
                📝 <strong>Demo Mode:</strong> This is a UI mockup. In your actual app, replace the mock socket with real socket.io-client connection.
            </div>

            {/* Connection Status */}
            <div style={{
                padding: '10px',
                marginBottom: '20px',
                backgroundColor: isConnected ? '#d4edda' : '#f8d7da',
                border: `1px solid ${isConnected ? '#c3e6cb' : '#f5c6cb'}`,
                borderRadius: '4px',
                color: isConnected ? '#155724' : '#721c24'
            }}>
                Status: {isConnected ? '🟢 Connected' : '🔴 Disconnected'}
            </div>

            {/* Messages Display */}
            <div style={{
                border: '1px solid #ddd',
                height: '300px',
                overflowY: 'auto',
                padding: '10px',
                marginBottom: '20px',
                backgroundColor: '#f9f9f9'
            }}>
                {messages.length === 0 ? (
                    <p style={{ color: '#666', fontStyle: 'italic' }}>No messages yet. Start the conversation!</p>
                ) : (
                    messages.map((msg, index) => (
                        <div key={index} style={{
                            padding: '8px',
                            marginBottom: '5px',
                            backgroundColor: '#fff',
                            borderRadius: '4px',
                            border: '1px solid #eee'
                        }}>
                            <strong>{msg.sender}:</strong> {msg.text}
                        </div>
                    ))
                )}
            </div>

            {/* Message Input */}
            <div style={{ display: 'flex', gap: '10px' }}>
                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    style={{
                        flex: 1,
                        padding: '10px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '14px'
                    }}
                    disabled={!isConnected}
                />
                <button
                    onClick={sendMessage}
                    disabled={!isConnected || !newMessage.trim()}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: isConnected && newMessage.trim() ? '#007bff' : '#6c757d',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: isConnected && newMessage.trim() ? 'pointer' : 'not-allowed',
                        fontSize: '14px'
                    }}
                >
                    Send
                </button>
            </div>
        </div>
    );
};

export default ChatHome;