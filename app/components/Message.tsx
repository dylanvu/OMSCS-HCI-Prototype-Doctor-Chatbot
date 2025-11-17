import ReactMarkdown from "react-markdown";
import { ChatMessage } from "../interfaces/interfaces";

export default function Message({ message }: { message: ChatMessage }) {
  return (
    <div
      className={`flex w-full ${
        message.role === "user" ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-xs sm:max-w-md p-3 rounded-2xl shadow-md transition-colors duration-300
        ${
          message.role === "user"
            ? "bg-blue-500 text-white rounded-br-none"
            : "bg-gray-100 text-gray-800 dark:bg-zinc-800 dark:text-gray-200 rounded-tl-none"
        }`}
      >
        <ReactMarkdown>{message.message}</ReactMarkdown>
      </div>
    </div>
  );
}
