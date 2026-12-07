import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Camera } from 'lucide-react';
import { STUDIO_INFO } from '../../lib/studioData';

interface ChatbotProps {
  onNavigateHome?: (section?: string) => void;
}

const quickReplies = [
  'Wedding packages',
  'Studio hours & location',
  'View portfolio',
  'Book consultation',
];

const botResponses: Record<string, string> = {
  'Wedding packages': `We offer customized wedding, prewedding, engagement, and candid photography coverage. Call us at ${STUDIO_INFO.phone} or submit an enquiry for tailored pricing.`,
  'Studio hours & location': `We're open ${STUDIO_INFO.hours} at Focus Photography, Near GH, Mandhaveli, Kallakurichi-606202.`,
  'View portfolio': 'Scroll to the Portfolio section above or explore any category under Services to view our curated galleries!',
  'Book consultation': `You can fill out the booking form in the Contact section or call/WhatsApp us directly on ${STUDIO_INFO.phone}.`,
};

interface Message {
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export default function Chatbot({ onNavigateHome }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      text: 'Welcome to Focus Studio! How can we help you plan your celebration?',
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleQuickReply = (reply: string) => {
    const userMessage: Message = {
      text: reply,
      isBot: false,
      timestamp: new Date(),
    };

    const botMessage: Message = {
      text: botResponses[reply] || `Thanks for reaching out! Call us at ${STUDIO_INFO.phone} for immediate assistance.`,
      isBot: true,
      timestamp: new Date(),
    };

    if (reply === 'View portfolio') {
      onNavigateHome?.('portfolio');
    } else if (reply === 'Book consultation') {
      onNavigateHome?.('contact');
    }

    setMessages((prev) => [...prev, userMessage, botMessage]);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      text: inputValue.trim(),
      isBot: false,
      timestamp: new Date(),
    };

    const botMessage: Message = {
      text: `Thank you for your note! For the quickest response, call or WhatsApp our studio directly at ${STUDIO_INFO.phone} or email ${STUDIO_INFO.email}.`,
      isBot: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInputValue('');
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.6 }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close studio assistant' : 'Open studio assistant'}
        className="fixed bottom-6 right-5 z-40 w-14 h-14 bg-[#B98235] text-white rounded-full shadow-xl hover:bg-[#98672A] transition-colors flex items-center justify-center cursor-pointer"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <MessageCircle size={24} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-5 z-50 w-[calc(100vw-2.5rem)] sm:w-96 bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#241D1A] border-b border-[#3A302B] p-4 text-white flex items-center gap-3">
              <div className="w-10 h-10 bg-[#322925] border border-[#B98235]/40 rounded-xl flex items-center justify-center text-[#B98235]">
                <Camera size={20} />
              </div>
              <div>
                <div className="font-serif font-bold text-base">Focus Studio Assistant</div>
                <div className="text-xs text-[#E8CFA8]">Here to help plan your session</div>
              </div>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-3 bg-[#F8F5F0] dark:bg-[#1A1512]">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      message.isBot
                        ? 'bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-[#F8F5F0]'
                        : 'bg-[#B98235] text-white'
                    }`}
                  >
                    {message.text}
                  </div>
                </motion.div>
              ))}

              {messages.length <= 2 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {quickReplies.map((reply) => (
                    <button
                      type="button"
                      key={reply}
                      onClick={() => handleQuickReply(reply)}
                      className="px-3 py-1.5 text-xs font-medium bg-[#F0E7DA] dark:bg-[#322925] text-[#241D1A] dark:text-[#E8CFA8] border border-[#E8CFA8]/60 dark:border-[#3A302B] rounded-full hover:bg-[#B98235] hover:text-white transition-colors cursor-pointer"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-3 bg-white dark:bg-[#241D1A] border-t border-[#E9E1D8] dark:border-[#3A302B]">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about bookings or services..."
                  className="flex-1 px-4 py-2 text-sm rounded-full border border-[#E9E1D8] dark:border-[#3A302B] bg-[#F8F5F0] dark:bg-[#1A1512] text-[#241D1A] dark:text-white focus:outline-none focus:border-[#B98235]"
                />
                <button
                  type="button"
                  onClick={handleSendMessage}
                  aria-label="Send message"
                  className="w-10 h-10 bg-[#B98235] text-white rounded-full flex items-center justify-center hover:bg-[#98672A] transition-colors shrink-0 cursor-pointer"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
