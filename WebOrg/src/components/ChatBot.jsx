import { useState, useEffect, useRef } from "react";
import axios from "axios";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Ref untuk auto-scroll
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await axios.post("http://localhost:5001/chatbot", {
        message: input,
      });

      const botMsg = {
        sender: "bot",
        text:
          res.data?.reply ||
          res.data ||
          "Maaf, saya tidak mengerti maksud Anda 😢",
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Waduh, server saya lagi pusing nih (Error) 😢",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* FLOAT BUTTON DENGAN ANIMASI PULSE */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-tr from-indigo-600 to-purple-600 hover:scale-110 active:scale-95 transition-all duration-300 text-white p-4 rounded-full shadow-[0_10px_25px_rgba(79,70,229,0.4)] z-50 flex items-center gap-2 group"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out font-medium">
          Tanya AI
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
      </button>

      {/* CHATBOX CONTAINER */}
      {open && (
        <div className="fixed bottom-24 right-6 w-[380px] sm:w-[420px] h-[600px] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-3xl flex flex-col z-50 border border-gray-100 overflow-hidden animate-in fade-in zoom-in duration-300">
          {/* HEADER DENGAN GRADIENT */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-5 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                🤖
              </div>
              <div>
                <h2 className="font-bold text-base leading-tight">
                  Asisten Organisasi
                </h2>
                <p className="text-[10px] text-indigo-100 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>{" "}
                  Online | Siap Membantu
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="hover:bg-white/20 p-2 rounded-xl transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* CHAT AREA */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#f8fafc] scroll-smooth"
          >
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-3">
                <div className="bg-indigo-50 p-4 rounded-2xl">
                  <p className="text-gray-600 text-sm italic">
                    "Halo! 👋 Mau tahu siapa ketua BEM atau info organisasi
                    lainnya? Tanya saya saja!"
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-2 w-full px-4">
                  <button
                    onClick={() => setInput("Siapa ketua BEM?")}
                    className="text-xs bg-white border border-indigo-100 text-indigo-600 p-2 rounded-lg hover:bg-indigo-50 transition-colors"
                  >
                    "Siapa ketua BEM?"
                  </button>
                  <button
                    onClick={() => setInput("Apa itu HIMTI?")}
                    className="text-xs bg-white border border-indigo-100 text-indigo-600 p-2 rounded-lg hover:bg-indigo-50 transition-colors"
                  >
                    "Apa itu HIMTI?"
                  </button>
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] p-3.5 shadow-sm ${
                    msg.sender === "user"
                      ? "bg-indigo-600 text-white rounded-2xl rounded-tr-none"
                      : "bg-white text-gray-800 rounded-2xl rounded-tl-none border border-gray-100"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}

            {/* LOADING INDICATOR */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
          </div>

          {/* INPUT AREA DENGAN GLASSMORPHISM */}
          <div className="p-4 bg-white/80 backdrop-blur-md border-t border-gray-100">
            <div className="flex items-center gap-2 bg-gray-100 p-1.5 rounded-2xl focus-within:ring-2 ring-indigo-500/20 transition-all">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                className="bg-transparent flex-1 p-2.5 text-sm focus:outline-none ml-2"
                placeholder="Ketik pesan..."
              />
              <button
                onClick={sendMessage}
                disabled={isLoading || !input.trim()}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white p-2.5 rounded-xl transition-all shadow-lg shadow-indigo-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 transform rotate-90"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </div>
            <p className="text-[10px] text-center text-gray-400 mt-2">
              Powered by WebOrg AI v1.0
            </p>
          </div>
        </div>
      )}
    </>
  );
}
