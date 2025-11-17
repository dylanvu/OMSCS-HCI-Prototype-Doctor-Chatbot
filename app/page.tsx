"use client";

import { useState, useRef, useEffect } from "react";

import Message from "@/app/components/Message";
import {
  ChatItem,
  ChatMessage,
  isBookingData,
  isChatMessage,
} from "@/app/interfaces/interfaces";
import { BookButton } from "./components/BookButton";
import { DoctorInformation } from "./doctors";
import { AppointmentPanel } from "./components/AppointmentPanel";

export default function Home() {
  const defaultMessages: ChatItem[] = [
    {
      role: "assistant",
      message:
        "Welcome! Finding the right doctor is important, and I'm here to make it easier. I can help you find the right physician for you. What is the medical specialty that you need?",
    },
  ];

  const [input, setInput] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatItem[]>(defaultMessages);
  const [thinking, setThinking] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorInformation>();

  // Ref for auto-scrolling to the latest message
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Scroll to bottom whenever messages update
  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  // Placeholder function for API call (as provided in the original code)
  function handleSubmit() {
    if (input) {
      const newUserMessage: ChatMessage = { role: "user", message: input };
      const newMessages = [...chatHistory, newUserMessage];

      setChatHistory(newMessages);
      setInput("");
      setThinking(true);

      // filter out only the valid chat messages to send to gemini
      const validChatMessages = newMessages.filter((item) =>
        isChatMessage(item)
      );

      fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: newUserMessage.message,
          history: validChatMessages,
        }),
      }).then((response) => {
        if (response.ok) {
          response.json().then((data) => {
            const answer = JSON.parse(data.answer);
            console.log("Response data:", answer.message);
            // grab the message from the response
            const message = answer.message;
            console.log(message);

            // check if there is also a booking data
            const bookingData = answer.book;
            console.log("Booking data:", bookingData);

            // add the message to the chat history
            setChatHistory((prev) => [...prev, { role: "assistant", message }]);
            // if there is a booking data, add it to the chat history
            if (bookingData) {
              setChatHistory((prev) => [...prev, { doctor_id: bookingData }]);
            }
          });
        } else {
          console.error("Failed to get response from Gemini.");
        }
        setThinking(false);
      });
    }
  }

  return (
    // The outermost container maintains screen height and centers the chat window
    <div className="flex h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-4">
      {/* Main chat window: full vertical height, flex column */}
      <main className="flex h-full w-full max-w-3xl flex-col bg-white dark:bg-zinc-900 rounded-xl shadow-2xl overflow-hidden">
        {/* Messages Wrapper: takes up all available space and enables scrolling */}
        <div className="flex flex-col space-y-4 overflow-y-auto flex-grow p-6">
          {chatHistory.map((message, index) => {
            if (isChatMessage(message)) {
              return <Message key={index} message={message} />;
            } else if (isBookingData(message)) {
              return (
                <BookButton
                  key={index}
                  doctor_id={message.doctor_id}
                  selectDoctor={setSelectedDoctor}
                />
              );
            }
          })}
          {/* Always scroll to this ref */}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area: fixed height at the bottom, separated by a line */}
        <div className="p-4 border-t border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          <div className="relative">
            <input
              type="text"
              className="w-full p-3 pr-12 border border-gray-300 dark:border-zinc-700 rounded-xl text-gray-800 dark:text-white bg-gray-50 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150"
              placeholder={
                thinking ? "Gemini is thinking..." : "Type your message here..."
              }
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
            {/* Send Button/Icon */}
            <button
              onClick={handleSubmit}
              disabled={!input.trim() || thinking}
              className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-full transition duration-150
                  ${
                    !input.trim() || thinking
                      ? "text-gray-400 dark:text-gray-600 cursor-not-allowed"
                      : "text-blue-500 hover:bg-blue-100 dark:hover:bg-zinc-700"
                  }`}
            >
              {/* SVG for Send Icon (using lucide-react style) */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-send"
              >
                <path d="m22 2-7 20-4-9-9-4 20-7z" />
                <path d="M22 2 11 13" />
              </svg>
            </button>
          </div>
        </div>
      </main>
      {selectedDoctor && (
        <AppointmentPanel
          doctor={selectedDoctor}
          onClose={() => setSelectedDoctor(undefined)}
        />
      )}
    </div>
  );
}
