import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUi } from '../context/uiContext';
import { getChatResponse, GREETING, QUICK_ACTIONS } from '../data/chatResponses';
import { scrollToElement } from '../utils/scroll';

let nextMessageId = 1;
const createMessage = (sender, text, link) => ({ id: nextMessageId++, sender, text, link });

export default function ChatBox() {
  const { setContactTab } = useUi();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState(() => [createMessage('bot', GREETING)]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  // Keep the latest message in view
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const closeChat = () => {
    setIsOpen(false);
    setIsExpanded(false);
  };

  const runPageAction = (type) => {
    // The contact section is on the home page
    if (!scrollToElement('#contact')) navigate('/#contact');
    // Switch tabs once the smooth scroll has mostly finished
    setTimeout(() => setContactTab(type === 'tour' ? 'visit' : 'form'), 600);
  };

  const handleSend = (query) => {
    if (!query.trim()) return;

    const { reply, link, action } = getChatResponse(query);
    setMessages((prev) => [...prev, createMessage('user', query), createMessage('bot', reply, link)]);
    setInput('');
    if (action) setTimeout(() => runPageAction(action.type), action.delay);
  };

  return (
    <div className="chatbox-wrapper">
      {/* Floating Chat Bubble Button */}
      <button
        type="button"
        className={`chatbox-bubble ${isOpen ? 'active' : ''}`}
        onClick={isOpen ? closeChat : () => setIsOpen(true)}
        aria-label="Toggle chat assistant"
      >
        {isOpen ? (
          <i className="bi bi-x-lg"></i>
        ) : (
          <div className="bubble-icon-container">
            <i className="bi bi-chat-dots-fill"></i>
            <span className="bubble-status-dot"></span>
          </div>
        )}
      </button>

      {/* Chat Window Box */}
      {isOpen && (
        <div className={`chatbox-window ${isExpanded ? 'expanded' : ''}`}>
          {/* Header */}
          <div className="chatbox-header">
            <div className="chatbox-agent-info">
              <div className="chatbox-avatar">
                <i className="bi bi-stars"></i>
              </div>
              <div className="chatbox-name-container">
                <strong>Mela</strong>
                <div className="chatbox-status">
                  <span className="status-dot"></span>
                  <span>AI Event Planner</span>
                </div>
              </div>
            </div>
            <div className="chatbox-header-actions">
              <button
                type="button"
                className="chatbox-header-action-btn chatbox-expand-btn"
                onClick={() => setIsExpanded(!isExpanded)}
                aria-label={isExpanded ? 'Collapse chat window' : 'Expand chat window'}
              >
                <i className={`bi ${isExpanded ? 'bi-fullscreen-exit' : 'bi-fullscreen'}`}></i>
              </button>
              <button
                type="button"
                className="chatbox-header-action-btn chatbox-close"
                onClick={closeChat}
                aria-label="Close chat window"
              >
                <i className="bi bi-dash-lg"></i>
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="chatbox-body">
            {messages.map((msg) => (
              <div key={msg.id} className={`chatbox-msg-wrapper ${msg.sender}`}>
                {msg.sender === 'bot' && (
                  <div className="bot-avatar-circle">
                    <i className="bi bi-stars"></i>
                  </div>
                )}
                <div className="chatbox-msg-bubble">
                  <span>{msg.text}</span>
                  {msg.link && (
                    <Link to={msg.link.to} onClick={closeChat}>
                      {msg.link.label}
                    </Link>
                  )}
                </div>
              </div>
            ))}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Action Suggestions */}
          {messages.length === 1 && (
            <div className="chatbox-quick-actions">
              {QUICK_ACTIONS.map((action) => (
                <button
                  key={action.text}
                  type="button"
                  onClick={() => handleSend(action.query)}
                  className="quick-action-tag"
                >
                  {action.text}
                </button>
              ))}
            </div>
          )}

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="chatbox-footer"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about venue, capacities, location..."
              aria-label="Your message"
              className="chatbox-input"
            />
            <button type="submit" className="chatbox-send-btn" aria-label="Send message" disabled={!input.trim()}>
              <i className="bi bi-send-fill"></i>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
