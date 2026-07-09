import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false); // Track AI typing animation
  const [messages, setMessages] = useState([
    {
      text: "Hi! I am your AI Report Assistant. Ask me anything about writing your report or clearing blockers!",
      isBot: true,
    },
  ]);

  const messageEndRef = useRef(null);

  // Auto scroll to the newest message
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { text: input, isBot: false };
    setMessages((prev) => [...prev, userMsg]);
    const currentInput = input;
    setInput("");

    // Start typing animation
    setIsTyping(true);

    try {
      const response = await axios.post("http://localhost:8000/api/chatbot", {
        message: currentInput,
      });

      setMessages((prev) => [
        ...prev,
        { text: response.data.reply, isBot: true },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          text: "Sorry, I am having trouble connecting to the server.",
          isBot: true,
        },
      ]);
    } finally {
      // Turn off typing animation
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* 1. Floating Chat Button (3D Pop Effect) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="px-5 py-3.5 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-full border-b-4 border-blue-950 active:border-b-0 active:translate-y-[4px] transition-all duration-700 shadow-lg cursor-pointer flex items-center gap-2 tracking-wide"
        >
          <span>💬</span> Chat AI Help
        </button>
      )}

      {/* 2. Interactive Chat Window */}
      {isOpen && (
        <div className="w-[340px] h-[460px] bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-slate-200 flex flex-col overflow-hidden transform transition-all duration-300 animate-fadeIn">
          {/* Header Panel */}
          <div className="bg-blue-900 p-4 text-white flex justify-between items-center border-b border-blue-950">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-ping"></div>
              <span className="font-extrabold text-sm tracking-wide">
                🤖 AI Work Assistant
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-slate-200 text-xl font-bold cursor-pointer transition-colors px-1"
            >
              ×
            </button>
          </div>

          {/* Messages Render Area */}
          <div className="flex-1 p-4 overflow-y-auto bg-slate-50 flex flex-col gap-3 scrollbar-thin">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`max-w-[82%] text-sm p-3 rounded-2xl shadow-sm leading-relaxed break-words border transition-all duration-200 ${
                  m.isBot
                    ? "bg-white text-slate-800 align-self-start self-farthest border-slate-100 rounded-tl-none"
                    : "bg-blue-900 text-white self-end border-blue-950 rounded-tr-none"
                }`}
              >
                {m.text}
              </div>
            ))}

            {/* 3. Live 3D Bouncing Dots Typing Animation */}
            {isTyping && (
              <div className="max-w-[60px] bg-white border border-slate-100 text-slate-800 p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center justify-center gap-1.5 self-start">
                <span
                  className="w-1.5 h-1.5 bg-blue-900 rounded-full animate-bounce"
                  style={{ animationDelay: "0ms" }}
                ></span>
                <span
                  className="w-1.5 h-1.5 bg-blue-900 rounded-full animate-bounce"
                  style={{ animationDelay: "150ms" }}
                ></span>
                <span
                  className="w-1.5 h-1.5 bg-blue-900 rounded-full animate-bounce"
                  style={{ animationDelay: "300ms" }}
                ></span>
              </div>
            )}

            {/* Empty target element used to force auto-scrolling focus */}
            <div ref={messageEndRef} />
          </div>

          {/* Form Text Input Bar */}
          <form
            onSubmit={handleSend}
            className="p-3 bg-white border-t border-slate-100 flex gap-2 items-center"
          >
            <input
              type="text"
              placeholder="Ask me about blockers or status logs..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 text-slate-800 transition-all shadow-inner"
            />
            {/* Dark Blue Send Button */}
            <button
              type="submit"
              className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs rounded-xl border-b-2 border-blue-950 active:border-b-0 active:translate-y-[2px] transition-all cursor-pointer shadow-sm"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
