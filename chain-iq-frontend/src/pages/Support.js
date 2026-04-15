import React, { useState, useEffect, useContext } from 'react';
import { DataContext } from '../contexts/DataContext';
import { articles } from '../knowledgeBase';
import './Support.css';

const Support = () => {
  const { user } = useContext(DataContext); // Assuming user context has user info
  const [messages, setMessages] = useState([
    { id: 1, sender: 'support', text: 'Hello! How can we help you today?', timestamp: new Date() }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [faqSearch, setFaqSearch] = useState('');
  const [filteredFaqs, setFilteredFaqs] = useState(articles);

  useEffect(() => {
    setFilteredFaqs(
      articles.filter(article =>
        article.title.toLowerCase().includes(faqSearch.toLowerCase()) ||
        article.content.toLowerCase().includes(faqSearch.toLowerCase())
      )
    );
  }, [faqSearch]);

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: messages.length + 1,
        sender: 'user',
        text: newMessage,
        timestamp: new Date()
      };
      setMessages([...messages, message]);
      setNewMessage('');

      // Mock support response
      setTimeout(() => {
        const supportResponse = {
          id: messages.length + 2,
          sender: 'support',
          text: 'Thank you for your message. Our team will respond shortly.',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, supportResponse]);
      }, 1000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  const insertFaq = (faq) => {
    setNewMessage(`Regarding "${faq.title}": ${faq.content.substring(0, 100)}...`);
  };

  return (
    <div className="support-container">
      <h1>Customer Support</h1>
      <div className="support-content">
        <div className="chat-section">
          <div className="chat-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`message ${msg.sender}`}>
                <div className="message-text">{msg.text}</div>
                <div className="message-time">{msg.timestamp.toLocaleTimeString()}</div>
              </div>
            ))}
          </div>
          <div className="chat-input">
            <input
              type="text"
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
        <div className="faq-section">
          <h2>FAQs</h2>
          <input
            type="text"
            placeholder="Search FAQs..."
            value={faqSearch}
            onChange={(e) => setFaqSearch(e.target.value)}
          />
          <div className="faq-list">
            {filteredFaqs.slice(0, 5).map(faq => (
              <div key={faq.id} className="faq-item">
                <h3>{faq.title}</h3>
                <p>{faq.content.substring(0, 150)}...</p>
                <button onClick={() => insertFaq(faq)}>Use in Chat</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;