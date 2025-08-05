import React, { useState, useEffect } from 'react';
import ApiRequest from '../helpers/ApiRequest';
import '../css/Messages.css';
import { useNavigate } from 'react-router-dom';

export default function Messages() {
    const navigate = useNavigate();
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        const fetchMessages = async () => {
            const userId = window.location.pathname.split('/')[2];
            const response = await ApiRequest(`users/${userId}`, "GET", null);
            const data = await response.json();
            if (response.ok) {
                setMessages(data.messages);
                console.log("Messages fetched successfully:", data.messages);
            } else {
                console.error("Failed to fetch messages:", data);
            }
        }
        fetchMessages();
    }, []);

    return (
        <div className='messages-div'>
            <div className='table-header'>
                <h1 className='page-title'>Messages</h1>
                <button className='back-button' onClick={() => navigate('/')}>Back to Home</button>
            </div>

            <div className='messages-container'>
                {messages.length === 0 ? (
                    <div className='no-messages'>
                        <p>No messages found.</p>
                    </div>
                ) : (
                    messages.filter(msg => {
                        const content = msg.content;
                        if (!content) return false;
                        if (content.startsWith('{') && content.includes('"positions"')) return false;
                        return true;
                    }).map((message, index) => (
                        <div key={index} className={`message-box ${message.role}`}>
                        <div className='message-header'>
                            <div className='message-role'>
                            {message.role === 'user' ? (
                                <span className='user-role'>User</span>
                            ) : (
                                <span className='assistant-role'>Assistant</span>
                            )}
                            </div>
                        </div>
                        <div className='message-content'>
                            {message.content}
                        </div>
                        <div className='message-date'>
                            {new Date(message.createdAt).toLocaleString()}
                        </div>
                        </div>
                    ))

                )}
            </div>
        </div>
    );
}