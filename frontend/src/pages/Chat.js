import React, { useState, useRef, useEffect } from 'react';
import { useMutation } from 'react-query';
import styled from 'styled-components';
import { Send, MessageCircle, Bot, User, Loader } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import API_BASE_URL from '../config/api';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  height: calc(100vh - 120px);
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  color: white;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

const Description = styled.p`
  font-size: 1.1rem;
  opacity: 0.9;
  line-height: 1.6;
`;

const ChatContainer = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const ChatHeader = styled.div`
  padding: 1rem 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const CitySelector = styled.select`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  padding: 0.5rem 1rem;
  color: white;
  font-weight: 500;

  &:focus {
    outline: none;
    border-color: #667eea;
  }

  option {
    background: #2d3748;
    color: white;
  }
`;

const MessagesContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Message = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  ${props => props.isUser && 'flex-direction: row-reverse;'}
`;

const MessageIcon = styled.div`
  background: ${props => props.isUser ? '#667eea' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 50%;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  height: 40px;
`;

const MessageBubble = styled.div`
  background: ${props => props.isUser 
    ? 'rgba(102, 126, 234, 0.2)' 
    : 'rgba(255, 255, 255, 0.1)'};
  border: 1px solid ${props => props.isUser 
    ? 'rgba(102, 126, 234, 0.3)' 
    : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 12px;
  padding: 1rem;
  color: white;
  max-width: 70%;
  line-height: 1.5;
  white-space: pre-wrap;
`;

const InputContainer = styled.form`
  padding: 1rem 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  gap: 1rem;
  align-items: flex-end;
`;

const MessageInput = styled.textarea`
  flex: 1;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  padding: 0.75rem;
  color: white;
  resize: none;
  min-height: 44px;
  max-height: 120px;

  &:focus {
    outline: none;
    border-color: #667eea;
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }
`;

const SendButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.75rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  height: 44px;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: #5a67d8;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const SuggestionsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const SuggestionChip = styled.button`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 20px;
  padding: 0.5rem 1rem;
  color: white;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: #667eea;
  }
`;

function Chat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Namaste! I'm your cultural guide for Delhi and Tamil Nadu. Ask me anything about local culture, food, places to visit, or how to get around. How can I help you today?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const messagesEndRef = useRef(null);

  const chatMutation = useMutation(
    async ({ message, city, context }) => {
      const response = await axios.post(`${API_BASE_URL}/api/chat`, { message, city, context });
      return response.data;
    },
    {
      onSuccess: (data) => {
        const botMessage = {
          id: Date.now(),
          text: data.response,
          isUser: false,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
      },
      onError: (error) => {
        toast.error('Failed to send message. Please try again.');
        console.error('Chat error:', error);
      }
    }
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || chatMutation.isLoading) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    
    const context = messages.slice(-5).map(msg => ({
      role: msg.isUser ? 'user' : 'assistant',
      content: msg.text
    }));

    chatMutation.mutate({
      message: inputMessage,
      city: selectedCity,
      context
    });

    setInputMessage('');
  };

  const handleSuggestionClick = (suggestion) => {
    setInputMessage(suggestion);
  };

  const suggestions = [
    "What's the best street food in Old Delhi?",
    "How do I get from airport to city center?",
    "What does 'theekha' mean?",
    "Recommend a 2-day itinerary for Chennai",
    "What should I wear when visiting temples?",
    "Best time to visit Meenakshi Temple?",
    "How to bargain in Delhi markets?",
    "What's the difference between idli and dosa?"
  ];

  return (
    <Container>
      <Header>
        <Title>Cultural Chat</Title>
        <Description>
          Chat with your AI cultural guide. Ask about local customs, food, attractions, 
          transport, or anything else about Delhi and Tamil Nadu.
        </Description>
      </Header>

      <ChatContainer>
        <ChatHeader>
          <MessageCircle size={20} color="white" />
          <span style={{ color: 'white', fontWeight: '600' }}>Cultural Guide Assistant</span>
          <CitySelector 
            value={selectedCity} 
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            <option value="">Any City</option>
            <option value="delhi">Delhi</option>
            <option value="tamilnadu">Tamil Nadu</option>
          </CitySelector>
        </ChatHeader>

        <MessagesContainer>
          {messages.length === 1 && (
            <SuggestionsContainer>
              {suggestions.slice(0, 4).map((suggestion, index) => (
                <SuggestionChip 
                  key={index} 
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </SuggestionChip>
              ))}
            </SuggestionsContainer>
          )}

          {messages.map((message) => (
            <Message key={message.id} isUser={message.isUser}>
              <MessageIcon isUser={message.isUser}>
                {message.isUser ? <User size={20} /> : <Bot size={20} />}
              </MessageIcon>
              <MessageBubble isUser={message.isUser}>
                {message.text}
              </MessageBubble>
            </Message>
          ))}

          {chatMutation.isLoading && (
            <Message isUser={false}>
              <MessageIcon isUser={false}>
                <Loader size={20} className="animate-spin" />
              </MessageIcon>
              <MessageBubble isUser={false}>
                Thinking...
              </MessageBubble>
            </Message>
          )}

          <div ref={messagesEndRef} />
        </MessagesContainer>

        <InputContainer onSubmit={handleSubmit}>
          <MessageInput
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Ask me anything about local culture, food, places, or transport..."
            disabled={chatMutation.isLoading}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
          />
          <SendButton 
            type="submit" 
            disabled={!inputMessage.trim() || chatMutation.isLoading}
          >
            {chatMutation.isLoading ? (
              <Loader size={20} className="animate-spin" />
            ) : (
              <Send size={20} />
            )}
          </SendButton>
        </InputContainer>
      </ChatContainer>
    </Container>
  );
}

export default Chat;