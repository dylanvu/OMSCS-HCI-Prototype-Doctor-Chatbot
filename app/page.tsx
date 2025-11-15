"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

interface ChatMessage {
  role: "user" | "assistant";
  message: string;
}

export default function Home() {
  const defaultMessages: ChatMessage[] = [
    {
      role: "assistant",
      message:
        "Hi there! I'm here to help you find a new doctor. Tell me what you're looking for.",
    },
  ];

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(defaultMessages);
  const [thinking, setThinking] = useState(false);

  function handleSubmit() {
    if (input) {
      setMessages((prev) => [...prev, { role: "user", message: input }]);
      setInput("");
      setThinking(true);
      fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: input,
          history: messages,
        }),
      }).then((response) => {
        if (response.ok) {
          response.json().then((data) => {
            console.log(data.answer);
            setMessages((prev) => [
              ...prev,
              { role: "assistant", message: data.answer },
            ]);
          });
        } else {
          console.error("Failed to get response from Gemini.");
        }
        setThinking(false);
      });
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        {/* The chat interface wrapper */}
        <div>
          {/* The chat messages wrapper */}
          <div>
            {messages.map((message, index) => (
              <div key={index} className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-zinc-800"></div>
                <div className="ml-4 flex-1 text-sm">
                  <p className="text-gray-500 dark:text-zinc-400">
                    {message.role === "user" ? "You" : "Assistant"}
                  </p>
                  <div className="mt-1 text-gray-700 dark:text-zinc-200">
                    <ReactMarkdown>{message.message}</ReactMarkdown>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <input
            type="text"
            className="w-full mt-4 p-2 border-2 border-gray-200 dark:border-zinc-700 rounded-lg"
            placeholder="Type your message here..."
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSubmit();
              }
            }}
            value={input}
            disabled={thinking}
          />
        </div>
      </main>
    </div>
  );
}
