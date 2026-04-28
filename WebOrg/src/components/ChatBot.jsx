import { useState } from "react";
import axios from "axios";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await axios.post("http://localhost:5001/chatbot", {
        message: input,
      });
      const botMsg = {
        sender: "bot",
        text: res.data?.reply || res.data || "Bot tidak memberikan jawaban 😢",
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Server error 😢" },
      ]);
    }

    setInput("");
  };

  return (
    <>
      {/* FLOAT BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full shadow-xl text-lg z-50"
      >
        🤖 AI
      </button>

      {/* CHATBOX */}
      {open && (
        <div className="fixed bottom-20 right-6 w-[400px] h-[550px] bg-white shadow-2xl rounded-2xl flex flex-col z-50 border">
          {/* HEADER */}
          <div className="bg-indigo-600 text-white p-4 flex justify-between items-center rounded-t-2xl">
            <h2 className="font-bold text-lg">AI Assistant</h2>

            {/* 🔴 CLOSE BUTTON (FIX UTAMA) */}
            <button
              onClick={() => setOpen(false)}
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg text-sm font-bold"
            >
              ✖
            </button>
          </div>

          {/* CHAT AREA */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.length === 0 && (
              <p className="text-gray-500 text-sm text-center">
                Tanya sesuatu seperti:
                <br />
                <b>siapa ketua dari BEM</b>
              </p>
            )}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl max-w-[80%] text-sm ${
                  msg.sender === "user"
                    ? "bg-indigo-500 text-white ml-auto"
                    : "bg-gray-200 text-black"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* INPUT */}
          <div className="p-3 border-t flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              className="border flex-1 p-2 rounded-lg focus:outline-none"
              placeholder="Ketik pertanyaan..."
            />

            <button
              onClick={sendMessage}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 rounded-lg"
            >
              Kirim
            </button>
          </div>
        </div>
      )}
    </>
  );
}
