"use client";
import { useState, useEffect, useRef } from "react";
import { SendHorizonal } from "lucide-react";
import { motion } from "framer-motion";
import MessageBubble from "./messageBubble";
import TypingIndicator from "./typingindicator";

export default function ChatWindow() {
  const [messages, setMessages] = useState([
    {
      text: "Hello👋, I’m Dobby - your Sentient Chat Assitant.",
      isUser: false,
      profilePic: "https://media.tenor.com/V_YWup9O3n0AAAAe/dobby-sentient.png",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = {
      text: input,
      isUser: true,
      profilePic: "https://media.tenor.com/r_R9chKRLKkAAAAj/%D0%B4%D0%BE%D0%B1%D0%B1%D0%B8-sentient.gif",
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/dobby", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      const dobbyMsg = {
        text: data.reply || "Dobby seems confused 🧠 Try again.",
        isUser: false,
        profilePic: "https://media.tenor.com/V_YWup9O3n0AAAAe/dobby-sentient.png",
      };
      setMessages((prev) => [...prev, dobbyMsg]);
    } catch (err) {
      console.error("Dobby API error:", err);
      setMessages((prev) => [
        ...prev,
        {
          text: "Dobby is unavailable right now. 🛠️",
          isUser: false,
          profilePic: "https://media.tenor.com/V_YWup9O3n0AAAAe/dobby-sentient.png",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex justify-center w-full px-4 h-[70vh] sm:h-[80vh] md:h-[75vh] lg:h-[80vh] mt-[-25%] sm:mt-0 items-center">
      <div
        className="relative w-full max-w-md flex flex-col border border-gray-800 rounded-3xl shadow-2xl h-[60vh] sm:h-[80vh] bg-cover bg-center"
        style={{ backgroundImage: "url('/agi.png')" }}
      >
        <div className="text-center py-3 border-b border-gray-700 text-white font-bold text-lg sm:text-xl tracking-wide drop-shadow-lg">
          Sentient Chat with Dobby
        </div>

        <div
          ref={chatRef}
          className="flex-1 overflow-y-auto flex flex-col px-3 mt-4 space-y-3 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-900"
        >
          {messages.map((msg, i) => (
            <MessageBubble
              key={i}
              text={msg.text}
              isUser={msg.isUser}
              profilePic={msg.profilePic}
            />
          ))}
          {isTyping && <TypingIndicator profilePic="https://media.tenor.com/V_YWup9O3n0AAAAe/dobby-sentient.png" />}
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center mt-4 border-t border-gray-700 pt-3 px-2 py-2 md:py-4"
        >
          <input
            className="flex-1 bg-gray-900 text-gray-100 placeholder-gray-500 px-4 py-2 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200 shadow-sm text-sm sm:text-base"
            placeholder="Ask Dobby anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            className="ml-2 bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-2xl transition-all duration-200 shadow-lg hover:scale-105"
          >
            <SendHorizonal size={22} />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
