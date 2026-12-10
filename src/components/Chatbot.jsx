import { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send } from 'lucide-react';

const bounceDot = keyframes`
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.5; }
  40% { transform: scale(1); opacity: 1; }
`;

const WidgetRoot = styled.div`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 9999;
`;

const FabButton = styled(motion.button)`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: none;
  background: var(--color-primary);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 10px 30px rgba(232, 87, 26, 0.35);
  transition: background 0.25s ease;

  &:hover {
    background: var(--color-primary-light);
  }
`;

const ChatWindow = styled(motion.div)`
  position: absolute;
  bottom: 80px;
  right: 0;
  width: 320px;
  height: 450px;
  border-radius: 16px;
  background: var(--color-surface);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  @media (max-width: 400px) {
    width: 290px;
  }
`;

const ChatHeader = styled.div`
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  color: #ffffff;
  padding: 1rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const HeaderInfo = styled.div`
  h4 {
    font-size: 1rem;
    font-weight: 800;
    line-height: 1.2;
  }
  p {
    font-size: 0.78rem;
    opacity: 0.9;
  }
`;

const CloseBtn = styled.button`
  background: transparent;
  border: none;
  color: #ffffff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.2rem;
`;

const MessagesArea = styled.div`
  flex: 1;
  background: var(--color-bg);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  overflow-y: auto;
`;

const Bubble = styled.div`
  max-width: 85%;
  padding: 0.7rem 0.95rem;
  border-radius: 14px;
  font-size: 0.88rem;
  line-height: 1.5;
  align-self: ${({ $sender }) => ($sender === 'user' ? 'flex-end' : 'flex-start')};
  background: ${({ $sender }) =>
    $sender === 'user' ? 'var(--color-primary)' : 'var(--color-surface)'};
  color: ${({ $sender }) => ($sender === 'user' ? '#ffffff' : 'var(--color-text)')};
  border: ${({ $sender }) =>
    $sender === 'user' ? 'none' : '1px solid var(--color-border)'};
`;

const TypingBubble = styled.div`
  align-self: flex-start;
  padding: 0.7rem 0.95rem;
  border-radius: 14px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;

  span {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--color-primary);
    animation: ${bounceDot} 1.2s infinite ease-in-out;
  }
  span:nth-child(2) {
    animation-delay: 0.15s;
  }
  span:nth-child(3) {
    animation-delay: 0.3s;
  }
`;

const InputForm = styled.form`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
`;

const ChatInput = styled.input`
  flex: 1;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 999px;
  padding: 0.6rem 1rem;
  color: var(--color-text);
  font-size: 0.88rem;
  outline: none;

  &:focus {
    border-color: var(--color-primary);
  }
`;

const SendBtn = styled.button`
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: none;
  background: var(--color-primary);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.2s ease;

  &:hover {
    background: var(--color-primary-light);
  }
`;

function getBotReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return "Hello! Welcome to Vishal Kumar's portfolio (@vishuukj). Ask me about his skills, GitHub projects, live Vercel apps, or how to connect!";
  }
  if (lower.includes('skill') || lower.includes('tech') || lower.includes('stack')) {
    return 'Vishal builds with JavaScript, TypeScript, Next.js 15, React, Vite, Node.js, Express, Prisma, MongoDB, Tailwind CSS, Python, Java, and Vercel.';
  }
  if (lower.includes('project') || lower.includes('work') || lower.includes('repo')) {
    return 'Top projects include Lost & Found India (Next.js 15 + Prisma + MongoDB), Lumen E-Commerce (zero-dependency Node.js), Real-Time Chat App, Smart Memory Allocation System, StreamVibe, and Web PDF Editor.';
  }
  if (lower.includes('live') || lower.includes('demo') || lower.includes('vercel')) {
    return 'You can try Lost & Found India, Lumen E-Commerce, Real-Time Chat, StreamVibe, 3D E-Commerce, and the React To-Do List live on Vercel right from the Projects and Shipped sections!';
  }
  if (lower.includes('contact') || lower.includes('github') || lower.includes('linkedin') || lower.includes('reach')) {
    return 'Connect with Vishal on LinkedIn (linkedin.com/in/vishal-kumar-26443128b), GitHub (github.com/vishuukj), or send a message using the Contact form below!';
  }
  return "Great question! Try asking about Vishal's tech stack, flagship projects, live Vercel demos, or GitHub profile (@vishuukj).";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi! I'm Vishal's AI Assistant. Ask me about his GitHub projects, live apps, tech stack, or how to connect.",
    },
  ]);

  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, open]);

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg = { id: Date.now(), sender: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = getBotReply(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: 'bot', text: reply },
      ]);
      setTyping(false);
    }, 1000);
  };

  return (
    <WidgetRoot>
      <AnimatePresence>
        {open && (
          <ChatWindow
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            transition={{ duration: 0.25 }}
          >
            <ChatHeader>
              <HeaderInfo>
                <h4>Vishal&apos;s AI Bot</h4>
                <p>Ask me anything!</p>
              </HeaderInfo>
              <CloseBtn
                onClick={() => setOpen(false)}
                aria-label="Close chat"
              >
                <X size={20} />
              </CloseBtn>
            </ChatHeader>

            <MessagesArea>
              {messages.map((msg) => (
                <Bubble key={msg.id} $sender={msg.sender}>
                  {msg.text}
                </Bubble>
              ))}
              {typing && (
                <TypingBubble aria-label="Typing">
                  <span />
                  <span />
                  <span />
                </TypingBubble>
              )}
              <div ref={endRef} />
            </MessagesArea>

            <InputForm onSubmit={handleSend}>
              <ChatInput
                type="text"
                placeholder="Type a message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <SendBtn type="submit" aria-label="Send message">
                <Send size={18} />
              </SendBtn>
            </InputForm>
          </ChatWindow>
        )}
      </AnimatePresence>

      <FabButton
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
      >
        {open ? <X size={24} /> : <MessageSquare size={24} />}
      </FabButton>
    </WidgetRoot>
  );
}
