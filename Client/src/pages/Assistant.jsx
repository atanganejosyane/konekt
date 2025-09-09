import React, { useState } from "react";
import { FiSend } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const Assistant = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessage = { text: input, sender: "user" };
    setMessages([...messages, newMessage]);
    setInput("");
    setIsTyping(true);

    // Fake AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "This is a sample AI response.", sender: "bot" },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex h-screen p-6 bg-gray-50">
      {/* Left Side (Prompts) */}
      <div className="w-1/2 p-8 bg-white shadow-lg rounded-2xl flex flex-col justify-center items-center">
        <div className="text-center">
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-green-100">
              <span className="text-3xl">✨</span>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold mb-2 transition-all duration-300">
            Konekt Assistance
          </h2>
          <p className="text-gray-600 mb-6 transition-all duration-300">
            Your personal guide to resolving service issues. Get started by
            asking a question or trying one of these prompts.
          </p>

          {/* Prompts */}
          <div className="grid grid-cols-2 gap-4">
            {[
              "How do I file a complaint for a power outage?",
              "What information do I need to provide for a billing issue?",
              "Can you help me draft a complaint about poor customer service?",
              "Tell me the steps to report a leaky pipe.",
            ].map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => setInput(prompt)}
                className="px-4 py-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md hover:border-green-400 transition"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side (Chat) */}
      <div className="w-1/2 flex flex-col bg-white rounded-2xl shadow-lg ml-6">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b border-gray-200">
          <div className="w-10 h-10 flex items-center justify-center bg-green-600 rounded-full text-white">
            🤖
          </div>
          <div>
            <h3 className="font-semibold transition-all duration-300">
              Assistant
            </h3>
            <p className="text-green-500 text-sm font-medium transition-all duration-300">
              ● Online
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <AnimatePresence>
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className={`p-3 max-w-xs rounded-xl ${
                  msg.sender === "user"
                    ? "bg-green-100 self-end"
                    : "bg-gray-100 self-start"
                }`}
              >
                {msg.text}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-gray-200 px-3 py-2 rounded-xl inline-block"
            >
              <span className="flex space-x-1">
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></span>
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-400"></span>
              </span>
            </motion.div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Ask a question..."
            className="flex-1 p-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          />
          <button
            onClick={sendMessage}
            className="bg-green-600 p-3 rounded-full text-white hover:bg-green-700 transform hover:scale-105 transition"
          >
            <FiSend size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
